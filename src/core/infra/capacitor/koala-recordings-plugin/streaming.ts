import { plt } from '@/core/infra/platform.service';
import KoalaRecordingsManager from './koala-recordings.plugin';

// TODO see about merging filesystem service and this
export async function KoalaRecordingsManagerReadFile(uri: string, asBase64 = true) {
  if (plt.isAndroid()) {
    return await readDataInChunk(uri, asBase64);
  }
  const resp = await KoalaRecordingsManager.readFile({
    uri,
    asBase64,
  });
  return resp.content;
}

async function readDataInChunk(uri: string, asBase64: boolean) {
  let content = '';
  let eof;
  let streamId: number | undefined = undefined;
  do {
    const resp = await KoalaRecordingsManager.readFile({
      uri,
      asBase64,
      streamId,
    });
    if (!resp.content) {
      return null;
    }
    content += resp.content;
    streamId = resp.streamId;
    eof = resp.eof;
  } while (!eof);
  return content;
}
