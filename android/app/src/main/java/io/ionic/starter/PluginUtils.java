package io.ionic.starter;

import android.content.Context;
import android.content.UriPermission;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.util.Base64;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;

public class PluginUtils {
  public static boolean hasPersistedPermissions(Uri uri, Context context) {
    String childId = DocumentsContract.getDocumentId(uri);
    List<UriPermission> permissions = context.getContentResolver().getPersistedUriPermissions();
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

  public static String getFileBase64Content(Uri fileUri, Context context) throws IOException {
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
