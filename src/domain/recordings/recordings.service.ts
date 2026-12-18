import { DEFAULT_PROJECT_ID } from '@/constants';
import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';
import { FileResult } from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { Id } from 'tinybase/with-schemas';
import { midiFilesService } from '../midi/midi-files.service';
import { extractExtension } from './extensions';
import { DeletionType, Recording } from './recordings';

const R = StoreTables.Recordings;
const RM = StoreTables.RecordingsMetadata;
const M = StoreTables.MidiFiles;

class RecordingsService {
  constructor() {}

  list(): Recording[] {
    const recordings: Recording[] = [];
    const rTable = store.getTable(R);
    const mTable = store.getTable(RM);
    store.getRowIds(RM).forEach((rowId) => {
      recordings.push({
        ...rTable[rowId],
        ...mTable[rowId],
        id: rowId,
      });
    });
    return recordings;
  }

  upsert(files: FileResult[]) {
    const changedUris = new Set<string>();
    const existing = this.list();
    const leftoverIds = new Set(store.getRowIds(R));
    store.transaction(() => {
      files.forEach((f) => {
        const rowId = f.uri;
        const oldHash = store.getCell(R, rowId, 'hash');
        let oldRowId: string | undefined = undefined;
        if (!store.hasRow(R, rowId)) {
          // try to detect duplicate / result of move?
          oldRowId = this.findDuplicate(existing, f);
        }
        const [name, extension] = extractExtension(f.filename);
        store.setRow(R, rowId, { ...f, name, extension });

        if (oldRowId && store.hasRow(RM, oldRowId)) {
          // if found duplicate === rename => move old rows to new id
          const oldMeta = store.getRow(RM, oldRowId);
          const oldMidi = store.getRow(M, oldRowId);
          delete oldMeta.deletedBy;
          store.setRow(RM, rowId, oldMeta);
          if (oldMidi) store.setRow(M, rowId, oldMidi);
          this.hardDelete(oldRowId);
          leftoverIds.delete(oldRowId);
        } else if (!store.hasRow(RM, rowId)) {
          // if no duplicate and new
          store.setRow(RM, rowId, {
            projectId: DEFAULT_PROJECT_ID,
          });
          changedUris.add(rowId);
        } else if (store.hasCell(RM, rowId, 'deletedBy')) {
          // if no duplicate and previously deleted
          store.delCell(RM, rowId, 'deletedBy');
        } else if (oldHash !== f.hash) {
          // if no duplicate and previously upserted with an old hash
          midiFilesService.clear(rowId);
          changedUris.add(rowId);
        } else if (!store.hasCell(M, rowId, 'midi')) {
          changedUris.add(rowId);
        }
        leftoverIds.delete(rowId);
      });

      if (leftoverIds.size > 0) {
        leftoverIds.forEach((rowId) => {
          this.softDelete(rowId, 'fs');
        });
      }
    });
    return changedUris;
  }

  softDelete(rowId: Id, by: DeletionType) {
    store.setCell(RM, rowId, 'deletedBy', by);
  }

  hardDelete(rowId: Id) {
    store.transaction(() => {
      store.delRow(R, rowId);
      store.delRow(RM, rowId);
      store.delRow(M, rowId);
    });
  }

  private findDuplicate(existing: Recording[], f: FileResult) {
    return existing.find((r) => r.hash === f.hash && r.size === f.size && r.createdAt === f.createdAt)?.id;
  }
}

export const recordingsService = new RecordingsService();
