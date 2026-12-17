import { DEFAULT_PROJECT_ID } from '@/constants';
import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';
import { FileResult } from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { Id } from 'tinybase/with-schemas';
import { extractExtension } from './extensions';
import { DeletionType, Recording } from './recordings';

const R = StoreTables.Recordings;
const M = StoreTables.RecordingsMetadata;

class RecordingsService {
  constructor() {}

  list(): Recording[] {
    const recordings: Recording[] = [];
    const rTable = store.getTable(R);
    const mTable = store.getTable(M);
    store.getRowIds(M).forEach((rowId) => {
      recordings.push({
        ...rTable[rowId],
        ...mTable[rowId],
        id: rowId,
      });
    });
    return recordings;
  }

  upsert(files: FileResult[]) {
    const existing = this.list();
    const leftoverIds = new Set(store.getRowIds(R));
    store.transaction(() => {
      files.forEach((f) => {
        const rowId = f.uri;
        let oldRowId: string | undefined = undefined;
        if (!store.hasRow(R, rowId)) {
          // try to detect duplicate / result of move?
          oldRowId = this.findDuplicate(existing, f);
        }
        const [name, extension] = extractExtension(f.filename);
        store.setRow(R, rowId, { ...f, name, extension });

        if (oldRowId && store.hasRow(M, oldRowId)) {
          const oldMeta = store.getRow(M, oldRowId);
          delete oldMeta.deletedBy;
          store.setRow(M, rowId, oldMeta);
          this.hardDelete(oldRowId);
          leftoverIds.delete(oldRowId);
        } else if (!store.hasRow(M, rowId)) {
          store.setRow(M, rowId, {
            projectId: DEFAULT_PROJECT_ID,
          });
        } else if (store.hasCell(M, rowId, 'deletedBy')) {
          store.delCell(M, rowId, 'deletedBy');
        }
        leftoverIds.delete(rowId);
      });

      if (leftoverIds.size > 0) {
        leftoverIds.forEach((rowId) => {
          this.softDelete(rowId, 'fs');
        });
      }
    });
  }

  softDelete(rowId: Id, by: DeletionType) {
    store.setCell(M, rowId, 'deletedBy', by);
  }

  hardDelete(rowId: Id) {
    store.transaction(() => {
      store.delRow(R, rowId);
      store.delRow(M, rowId);
    });
  }

  private findDuplicate(existing: Recording[], f: FileResult) {
    return existing.find((r) => r.hash === f.hash && r.size === f.size && r.createdAt === f.createdAt)?.id;
  }
}

export const recordingsService = new RecordingsService();
