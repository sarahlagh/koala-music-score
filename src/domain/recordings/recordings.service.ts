import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';
import { FileResult } from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { Id } from 'tinybase/with-schemas';

const R = StoreTables.Recordings;

class RecordingsService {
  constructor() {}

  upsert(files: FileResult[]) {
    // TODO must compare with existing
    // update if found
    // delete if not found
    // detect if renamed
    // add if new
    const leftoverIds = new Set(store.getRowIds(R));
    store.transaction(() => {
      files.forEach((f) => {
        store.setRow(R, f.uri, f);
        leftoverIds.delete(f.uri);
      });
    });
    if (leftoverIds.size > 0) {
      leftoverIds.forEach((rowId) => {
        this.delete(rowId);
      });
    }
  }

  delete(rowId: Id) {
    store.delRow(R, rowId);
  }
}

export const recordingsService = new RecordingsService();
