import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';
import KoalaRecordingsManager, {
  FileResult,
} from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';

const R = StoreTables.Recordings;

class RecordingsService {
  constructor() {}

  /** called from task manager */
  fetch() {
    setTimeout(async () => {
      await this.asyncFetch();
    });
  }

  async asyncFetch() {
    console.log('[fs] updating recording cache');
    const res = await KoalaRecordingsManager.getFlatRecordingsList();
    this.upsert(res.files);
    console.log('[fs] done');
  }

  upsert(files: FileResult[]) {
    // TODO must compare with existing
    // update if found
    // delete if not found
    // add if new
    store.transaction(() => {
      files.forEach((f) => {
        store.setRow(R, f.uri, f);
      });
    });
  }
}

export const recordingsService = new RecordingsService();
