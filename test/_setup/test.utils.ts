import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';

export function nukeStorage() {
  store.setContent([{}, {}]);
}

export function newTestFile(uri: string) {
  return {
    uri,
    filename: uri,
    createdAt: 0,
    updatedAt: 0,
    extension: '.mid',
    hash: '000',
    size: 0,
  };
}

// tmp while projects aren't really defined
export function moveProject(uri: string, projectId: string) {
  store.setCell(StoreTables.RecordingsMetadata, uri, 'projectId', projectId);
}
