import { DEFAULT_PROJECT_ID } from '@/constants';
import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';
import { FileResult } from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { recordingsService } from '@/domain/recordings/recordings.service';
import fetchRecordingsQuery from '@/features/recordings-ui/queries/fetchRecordingsQuery';
import { moveProject, newTestFile } from '@@/_setup/test.utils';

const _testFiles: FileResult[] = [
  {
    uri: 'sheback',
    filename: "She's Back.mid",
    createdAt: new Date(2026, 1, 1).getTime(),
    updatedAt: new Date(2026, 12, 6).getTime(),
    size: 80,
    hash: '2489',
  },
  {
    uri: 'traitor',
    filename: 'Traitor.mid',
    createdAt: new Date(2026, 11, 5).getTime(),
    updatedAt: new Date(2026, 12, 17).getTime(),
    size: 9022,
    hash: '4897',
  },
  {
    uri: 'burden',
    filename: 'The Burden of Responsibility.mid',
    createdAt: new Date(2026, 8, 21).getTime(),
    updatedAt: new Date(2026, 12, 12).getTime(),
    size: 16,
    hash: '4674',
  },
];

function getTestFiles() {
  return structuredClone(_testFiles);
}

describe('recordings service', () => {
  test('should upsert new files', () => {
    const testFiles = getTestFiles();
    expect(recordingsService.list()).toHaveLength(0);
    const changedUris = recordingsService.upsert(testFiles);
    expect(recordingsService.list()).toHaveLength(testFiles.length);
    expect(changedUris).toHaveLength(testFiles.length);
  });

  test('should upsert existing unchanged files', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    const previous = recordingsService.list();

    // add one
    const newFile = newTestFile('newTest.0.mid');
    testFiles.push(newFile);
    const changedUris = recordingsService.upsert(testFiles);

    const newList = recordingsService.list();
    expect(newList).toHaveLength(_testFiles.length + 1);
    expect(changedUris).toHaveLength(1);
    expect(changedUris.has(newFile.uri)).toBe(true);
    delete (newFile as any).filename;
    expect(newList).toEqual([
      ...previous,
      {
        ...newFile,
        name: 'newTest.0',
        extension: '.mid',
        id: 'newTest.0.mid',
        projectId: DEFAULT_PROJECT_ID,
      },
    ]);
  });

  test('should handle uppercase extensions', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    const previous = recordingsService.list();

    // add one
    const newFile = newTestFile('newTest.0.MID');
    testFiles.push(newFile);
    recordingsService.upsert(testFiles);

    const newList = recordingsService.list();
    expect(newList).toHaveLength(_testFiles.length + 1);
    delete (newFile as any).filename;
    expect(newList).toEqual([
      ...previous,
      {
        ...newFile,
        name: 'newTest.0',
        extension: '.mid',
        id: 'newTest.0.MID',
        projectId: DEFAULT_PROJECT_ID,
      },
    ]);
  });

  test('should detect deleted files and soft-delete them', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);

    // delete one
    const deletedFile = testFiles.splice(0, 1)[0];

    const changedUris = recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idx = recordings.findIndex((r) => deletedFile.uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(changedUris).toHaveLength(0);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(recordings[idx]).toBeDefined();
    expect(recordings[idx].deletedBy).toBe('fs');
  });

  test('should replace updated files', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    moveProject(testFiles[0].uri, '1');

    // update one
    testFiles[0].size = 999;
    testFiles[0].updatedAt = Date.now();
    testFiles[0].hash = '9999';
    const changedUris = recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idx = recordings.findIndex((r) => testFiles[0].uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(changedUris).toHaveLength(1);
    expect(changedUris.has(testFiles[0].uri)).toBe(true);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(recordings[idx]).toBeDefined();
    expect(recordings[idx].deletedBy).toBeUndefined();
    expect(recordings[idx].size).toBe(testFiles[0].size);
    expect(recordings[idx].updatedAt).toBe(testFiles[0].updatedAt);
    expect(recordings[idx].hash).toBe(testFiles[0].hash);
    // user-defined metadata didn't change
    expect(recordings[idx].projectId).toBe('1');
  });

  test('should detect renamed files (extension changed', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    moveProject(testFiles[0].uri, '1');

    // update one
    const oldUri = testFiles[0].uri;
    testFiles[0].filename = testFiles[0].filename.replace('mid', 'moved');
    testFiles[0].uri = testFiles[0].filename;
    const changedUris = recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idxOld = recordings.findIndex((r) => oldUri === r.uri);
    const idxNew = recordings.findIndex((r) => testFiles[0].uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(changedUris).toHaveLength(0);
    expect(idxOld).toBe(-1);
    expect(idxNew).toBeGreaterThanOrEqual(0);
    // user-defined metadata didn't change
    expect(recordings[idxNew].projectId).toBe('1');
  });

  test('should detect renamed files (name changed', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    moveProject(testFiles[0].uri, '1');

    // update one
    const oldUri = testFiles[0].uri;
    testFiles[0].filename = 'moved.mid';
    testFiles[0].uri = testFiles[0].filename;
    const changedUris = recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idxOld = recordings.findIndex((r) => oldUri === r.uri);
    const idxNew = recordings.findIndex((r) => testFiles[0].uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(changedUris).toHaveLength(0);
    expect(idxOld).toBe(-1);
    expect(idxNew).toBeGreaterThanOrEqual(0);
    // user-defined metadata didn't change
    expect(recordings[idxNew].projectId).toBe('1');
  });

  test('should detect when previously deleted files are put back', () => {
    const testFiles = getTestFiles();
    moveProject(testFiles[0].uri, '1');
    recordingsService.upsert(testFiles);

    // delete one
    const deletedFile = testFiles.splice(0, 1)[0];
    recordingsService.upsert(testFiles);

    // put it back
    testFiles.push(deletedFile);
    const changedUris = recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idx = recordings.findIndex((r) => deletedFile.uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(changedUris).toHaveLength(0);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(recordings[idx]).toBeDefined();
    expect(recordings[idx].projectId).toBe('1');
    expect(recordings[idx].deletedBy).toBeUndefined();
  });

  test('should detect when previously deleted files are put back under new name', () => {
    const testFiles = getTestFiles();
    moveProject(testFiles[0].uri, '1');
    recordingsService.upsert(testFiles);

    // delete one
    const deletedFile = testFiles.splice(0, 1)[0];
    recordingsService.upsert(testFiles);

    // put it back
    deletedFile.uri = 'sneaky';
    deletedFile.filename = 'sneaky.mid';
    testFiles.push(deletedFile);
    const changedUris = recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idx = recordings.findIndex((r) => deletedFile.uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(changedUris).toHaveLength(0);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(recordings[idx]).toBeDefined();
    expect(recordings[idx].projectId).toBe('1');
    expect(recordings[idx].deletedBy).toBeUndefined();
  });

  test('hard delete clears all tables', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    const files = recordingsService.list();
    recordingsService.hardDelete(files[0].id);

    expect(recordingsService.list()).toEqual(files.toSpliced(0, 1));
    expect(store.hasRow(StoreTables.Recordings, files[0].id)).toBe(false);
    expect(store.hasRow(StoreTables.RecordingsMetadata, files[0].id)).toBe(false);
    expect(store.hasRow(StoreTables.MidiFiles, files[0].id)).toBe(false);
  });
});

describe('fetchRecordingsQuery', () => {
  test('by default should exclude soft deleted files', async () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({})).toHaveLength(_testFiles.length);

    // delete one
    testFiles.splice(0, 1);

    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({})).toHaveLength(_testFiles.length - 1);
  });
});
