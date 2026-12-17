import KoalaRecordingsManager from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { recordingsService } from '@/domain/recordings/recordings.service';
import fetchRecordingsQuery from '@/features/recordings-ui/queries/fetchRecordingsQuery';

async function getTestFiles() {
  // on web, get mock anyway:
  return (await KoalaRecordingsManager.getFlatRecordingsList()).files;
}

describe('recordings service', () => {
  test('should upsert new files', async () => {
    const testFiles = await getTestFiles();
    expect(fetchRecordingsQuery.getResults({})).toHaveLength(0);
    recordingsService.upsert(testFiles);
    expect(fetchRecordingsQuery.getResults({})).toHaveLength(testFiles.length);
  });

  test.todo('should detect deleted files and soft-delete them');
  test.todo('should detect renamed files');
  test.todo('should detect updated files');
});
