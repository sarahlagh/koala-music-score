import KoalaRecordingsManager from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { settings } from '@/core/settings/settings.service';
import { schedule } from '@/core/tasks/scheduler.service';
import { TaskNames } from '@/core/tasks/tasks-registry';
import { EXTENSIONS } from './extensions';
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
    let path = settings.get('selectedDirectory') || null;
    console.debug('[fs] path', path);
    if (!path) {
      console.log('[fs] no directory selected, prompting user');
      path = (await KoalaRecordingsManager.selectDir()).path;
      if (!path) {
        console.log('[fs] cache update stopped');
        return;
      }
      settings.set('selectedDirectory', path);
    }
    const res = await KoalaRecordingsManager.getFlatRecordingsList({ path, allowedExtensions: EXTENSIONS });
    recordingsService.upsert(res.files);
    console.log('[fs] cache update done');
  }

  async selectNewDir() {
    const selectedPath = await KoalaRecordingsManager.selectDir();
    console.log('[fs] selected new directory');
    if (selectedPath.path) {
      settings.set('selectedDirectory', selectedPath.path);
      this.fetchNow();
    }
  }
}

export const recordingFilesService = new RecordingFilesService();
