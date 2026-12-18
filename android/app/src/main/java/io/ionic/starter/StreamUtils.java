package io.ionic.starter;

import android.content.Context;
import android.net.Uri;
import android.util.Base64;

import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import com.getcapacitor.PluginCall;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public class StreamUtils {
  private static class StreamedFile {
    InputStream in;
    int readOffset;
    long fileLength;
  }
  private record Chunk(String chunk, boolean eof) {}

  private static int idCount = 1;
  private static final Map<Integer, StreamedFile> streamedFiles = new HashMap<>();

  public static boolean isValidStreamId(Integer streamId) {
    return streamedFiles.containsKey(streamId);
  }

  public static void handleReadStreaming(PluginCall call, Context context, Integer streamId, Uri uri, long fileLength) throws FileNotFoundException {
    // is already streaming
    if (streamId != null) {
      Logger.debug("existing streamId = " + streamId);
      if (!StreamUtils.isValidStreamId(streamId)) {
        call.reject("invalid streamId");
        return;
      }
      readFileChunk(call, streamId, streamedFiles.get(streamId));
      return;
    }
    // else start streaming
    streamId = openStream(context.getContentResolver().openInputStream(uri), fileLength);
    readFileChunk(call, streamId, streamedFiles.get(streamId));
  }

  private static void readFileChunk(PluginCall call, int streamId, StreamedFile streamedFile) {
    try {
      boolean asBase64 = Boolean.TRUE.equals(call.getBoolean("asBase64", false));
      Chunk chunk = readIn(streamedFile, asBase64);
      if (chunk.eof) {
        streamedFile.in.close();
        streamedFiles.remove(streamId);
        Logger.debug("successfully removed streamId = " + streamId);
      }
      call.resolve(new JSObject()
        .put("content", chunk.chunk)
        .put("eof", chunk.eof)
        .put("streamId", streamId));
    } catch (Throwable e) {
      Logger.error("Error writing to file", e);
      try { streamedFile.in.close(); } catch (Exception e2) { /* ignore */ }
      streamedFiles.remove(streamId);
      call.reject(e.getMessage());
    }
  }

  private static final int CHUNK_SIZE = 3000000;
  private static Chunk readIn(StreamedFile streamedFile, boolean asBase64) throws IOException {
    long fileLength = streamedFile.fileLength;
    int offset = streamedFile.readOffset;
    int size = Math.toIntExact(Math.min(CHUNK_SIZE, fileLength - offset));
    byte[] arr = new byte[size];
    streamedFile.in.read(arr, 0, size);
    streamedFile.readOffset += size;
    if (asBase64) {
      return new Chunk(Base64.encodeToString(arr, Base64.NO_WRAP), fileLength - streamedFile.readOffset <= 0);
    }
    return new Chunk(new String(arr), fileLength - streamedFile.readOffset <= 0);
  }

  private static int openStream(InputStream in, long fileLength) {
    int streamId = idCount++;
    StreamedFile streamedFile = new StreamedFile();
    streamedFile.in = in;
    streamedFile.readOffset = 0;
    streamedFile.fileLength = fileLength;
    streamedFiles.put(streamId, streamedFile);
    return streamId;
  }
}
