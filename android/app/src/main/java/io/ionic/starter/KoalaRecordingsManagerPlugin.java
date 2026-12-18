package io.ionic.starter;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.UriPermission;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.util.Base64;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import androidx.documentfile.provider.DocumentFile;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringBufferInputStream;
import java.math.BigInteger;
import java.nio.file.Files;
import java.nio.file.attribute.BasicFileAttributes;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.List;
import java.util.Objects;

@CapacitorPlugin(name = "KoalaRecordingsManager")
public class KoalaRecordingsManagerPlugin extends Plugin {

  @PluginMethod
  public void selectDir(PluginCall call) {
    Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
    intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION
      | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
      | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION
      | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
    startActivityForResult(call, intent, "selectDirCallback");
  }

  @ActivityCallback
  private void selectDirCallback(PluginCall call, ActivityResult result) {
    try {
      int resultCode = result.getResultCode();
      switch (resultCode) {
        case Activity.RESULT_OK:
          if (result.getData() != null && result.getData().getData() != null) {
            Uri treeUri = result.getData().getData();
            getContext().getContentResolver()
              .takePersistableUriPermission(
                treeUri, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            DocumentFile directory = DocumentFile.fromTreeUri(getContext(), treeUri);
            call.resolve(new JSObject().put("path", directory.getUri()));
          } else {
            call.reject("listDirectory failed");
          }
          break;
        case Activity.RESULT_CANCELED:
          call.reject("listDirectory canceled");
          break;
        default:
          call.reject("listDirectory failed");
      }
    } catch (Exception ex) {
      String message = ex.getMessage();
      Logger.error(message);
      call.reject(message);
    }
  }

  @PluginMethod
  public void getFlatRecordingsList(PluginCall call) {
    try {
      String fileUri = call.getString("path");
      List<String> allowedExtensions = call.getArray("allowedExtensions").toList();
      Uri uriObj = Uri.parse(fileUri);
      // check perms are still granted
      if (!hasPersistedPermissions(uriObj)) {
        call.reject("perms not persisted");
        return;
      }
      DocumentFile directory = DocumentFile.fromTreeUri(getContext(), uriObj);
      JSObject ret = new JSObject();
      if (directory != null && directory.isDirectory()) {
        ret.put("name", directory.getName());
        JSArray files = new JSArray();
        for (DocumentFile file : directory.listFiles()) {
          if (Objects.requireNonNull(file.getName()).startsWith(".")) continue;
          if (file.isFile() && allowedExtensions.stream().anyMatch(ext -> Objects.requireNonNull(file.getName()).endsWith(ext))) {
            JSObject jsFile = this.createJsFile(file);
            this.enrichFileEntryFromContent(jsFile, file.getUri(), getContext());
            files.put(jsFile);
          }
        }
        ret.put("files", files);
      }
      call.resolve(ret);
    } catch (Throwable e) {
      Logger.error(e.getMessage(), e);
      call.reject("unexpected error");
    }
  }

  private JSObject createJsFile(DocumentFile file) {
    JSObject jsFile = new JSObject();
    jsFile.put("uri", file.getUri().toString());
    jsFile.put("filename", file.getName());
    jsFile.put("createdAt", file.lastModified()); // creation time not exposed
    jsFile.put("updatedAt", file.lastModified());
    jsFile.put("size", file.length());
    return jsFile;
  }

  private void enrichFileEntryFromContent(JSObject jsFile, Uri fileUri, Context context) {
    try {
      String base64Content = getFileBase64Content(fileUri, context);
      if (base64Content != null) {
        jsFile.put("hash", getHash(base64Content));
      }
    } catch (Throwable e) {
      Logger.error(e.getMessage(), e);
    }
  }

  private String getHash(String content) throws NoSuchAlgorithmException {
    MessageDigest digest = null;
    try {
      digest = MessageDigest.getInstance("SHA-256");
      byte[] data = digest.digest(content.getBytes());
      return String.format("%0" + (data.length*2) + "X", new BigInteger(1, data));
    } finally {
      if (digest != null) {
        digest.reset();
      }
    }
  }

  private boolean hasPersistedPermissions(Uri uri) {
    String childId = DocumentsContract.getDocumentId(uri);
    List<UriPermission> permissions = getContext().getContentResolver().getPersistedUriPermissions();
    for (UriPermission perm : permissions) {
      if (!perm.isReadPermission()) continue;
      Uri root = perm.getUri();
      String rootId = DocumentsContract.getTreeDocumentId(root);
      if (childId.equals(rootId) || childId.startsWith(rootId + "/")) {
        return true; // input is tree root or descendant
      }
    }
    return false;
  }

  @PluginMethod
  public void readFile(PluginCall call) {
    try {
      String fileUri = call.getString("uri");
      Uri uriObj = Uri.parse(fileUri);
      // check perms are still granted
      if (!hasPersistedPermissions(uriObj)) {
        call.reject("perms not persisted");
        return;
      }
      JSObject ret = new JSObject();
      String base64Content = getFileBase64Content(uriObj, getContext());
      if (base64Content != null) {
        ret.put("data", base64Content);
      }
      call.resolve(ret);

    } catch (Throwable e) {
      String message = e.getMessage();
      Logger.error(message, e);
      call.reject(e.getMessage());
    }
  }

  private String getFileBase64Content(Uri fileUri, Context context) throws IOException {
    try (InputStream in = context.getContentResolver().openInputStream(fileUri);
         BufferedInputStream bi = new BufferedInputStream(in);
         ByteArrayOutputStream baos = new ByteArrayOutputStream();
    ) {
      if (in == null) throw new IOException("invalid data");
      int theByte;
      while((theByte = bi.read()) != -1) baos.write(theByte);
      return Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP);
    }
  }
}
