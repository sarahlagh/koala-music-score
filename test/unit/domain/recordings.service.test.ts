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
    name: "She's Back",
    extension: '.mid',
    createdAt: new Date(2026, 1, 1).getTime(),
    updatedAt: new Date(2026, 12, 6).getTime(),
    size: 80,
    hash: '2489',
  },
  {
    uri: 'traitor',
    name: 'Traitor',
    extension: '.mid',
    createdAt: new Date(2026, 11, 5).getTime(),
    updatedAt: new Date(2026, 12, 17).getTime(),
    size: 9022,
    hash: '4897',
  },
  {
    uri: 'burden',
    name: 'The Burden of Responsibility',
    extension: '.mid',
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
    recordingsService.upsert(testFiles);
    expect(recordingsService.list()).toHaveLength(testFiles.length);
  });

  test('should upsert existing unchanged files', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    const previous = recordingsService.list();

    // add one
    const newFile = newTestFile('newTest');
    testFiles.push(newFile);
    recordingsService.upsert(testFiles);

    const newList = recordingsService.list();
    expect(newList).toHaveLength(_testFiles.length + 1);
    expect(newList).toEqual([
      ...previous,
      { ...newFile, id: 'newTest', deleted: false, projectId: DEFAULT_PROJECT_ID },
    ]);
  });

  test('should detect deleted files and soft-delete them', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);

    // delete one
    const deletedFile = testFiles.splice(0, 1)[0];

    recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idx = recordings.findIndex((r) => deletedFile.name === r.name);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(recordings[idx]).toBeDefined();
    expect(recordings[idx].deleted).toBe(true);
  });

  test('should replace updated files', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    moveProject(testFiles[0].uri, '1');

    // update one
    testFiles[0].size = 999;
    testFiles[0].updatedAt = Date.now();
    testFiles[0].hash = '9999';
    recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idx = recordings.findIndex((r) => testFiles[0].name === r.name);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(idx).toBeGreaterThanOrEqual(0);
    expect(recordings[idx]).toBeDefined();
    expect(recordings[idx].deleted).toBe(false);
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
    testFiles[0].extension = 'moved';
    testFiles[0].uri = 'moved';
    recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idxOld = recordings.findIndex((r) => oldUri === r.uri);
    const idxNew = recordings.findIndex((r) => testFiles[0].uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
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
    testFiles[0].name = 'moved';
    testFiles[0].uri = 'moved';
    recordingsService.upsert(testFiles);

    const recordings = recordingsService.list();
    const idxOld = recordings.findIndex((r) => oldUri === r.uri);
    const idxNew = recordings.findIndex((r) => testFiles[0].uri === r.uri);
    expect(recordings).toHaveLength(_testFiles.length);
    expect(idxOld).toBe(-1);
    expect(idxNew).toBeGreaterThanOrEqual(0);
    // user-defined metadata didn't change
    expect(recordings[idxNew].projectId).toBe('1');
  });

  test('hard delete clears all tables', () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    const files = recordingsService.list();
    recordingsService.hardDelete(files[0].id);

    expect(recordingsService.list()).toEqual(files.toSpliced(0, 1));
    expect(store.hasRow(StoreTables.Recordings, files[0].id)).toBe(false);
    expect(store.hasRow(StoreTables.RecordingsMetadata, files[0].id)).toBe(false);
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

  test('includeSoftDeleted: false should exclude soft deleted files', async () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({ includeSoftDeleted: false })).toHaveLength(_testFiles.length);

    // delete one
    testFiles.splice(0, 1);

    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({ includeSoftDeleted: false })).toHaveLength(_testFiles.length - 1);
  });

  test('includeSoftDeleted: true should return all including soft deleted files', async () => {
    const testFiles = getTestFiles();
    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({ includeSoftDeleted: true })).toHaveLength(_testFiles.length);

    // delete one
    testFiles.splice(0, 1);

    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({ includeSoftDeleted: true })).toHaveLength(_testFiles.length);
  });
});
