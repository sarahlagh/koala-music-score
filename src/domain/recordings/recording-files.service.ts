import KoalaRecordingsManager from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { schedule } from '@/core/tasks/scheduler.service';
import { TaskNames } from '@/core/tasks/tasks-registry';
import { recordingsService } from './recordings.service';

class RecordingFilesService {
  constructor() {}

  /** called from task manager */
  fetch() {
    setTimeout(async () => {
      await this.asyncFetch();
    });
  }

  fetchNow() {
    schedule.flushByName(TaskNames.NATIVE_FETCH_RECORDINGS);
  }

  async asyncFetch() {
    console.log('[fs] updating recording cache');
    const res = await KoalaRecordingsManager.getFlatRecordingsList();
    recordingsService.upsert(res.files);
    console.log('[fs] done');
  }

  async selectNewDir() {
    const selectedPath = await KoalaRecordingsManager.selectDir({ force: true });
    console.log('[fs] selected new directory');
    if (selectedPath) {
      this.fetchNow();
    }
  }
}

export const recordingFilesService = new RecordingFilesService();
