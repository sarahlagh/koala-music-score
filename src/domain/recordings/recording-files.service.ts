import KoalaRecordingsManager from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { settings } from '@/core/settings/settings.service';
import { schedule } from '@/core/tasks/scheduler.service';
import { TaskNames } from '@/core/tasks/tasks-registry';
import { EXTENSIONS } from './extensions';
import { recordingsService } from './recordings.service';

const playerModule = import('@/features/playback');

class RecordingFilesService {
  constructor() {}

  /** called from task manager */
  scheduleFetch() {
    setTimeout(async () => {
      await this.asyncFetch();
    });
  }

  runTaskNow() {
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
    const changedUris = recordingsService.upsert(res.files);
    console.log('[fs] cache update done');
    console.log('[fs] schedule midi cache update for changed hashes', changedUris.size);
    this.scheduleMidiUpdate(changedUris);
    console.log('[fs] schedule done');
  }

  private scheduleMidiUpdate(changedUris: Set<string>) {
    changedUris.forEach((uri) => {
      setTimeout(async () => {
        const player = await playerModule.then((m) => m.player);
        await player.fetchMidi(uri);
      });
    });
  }

  async selectNewDir() {
    const selectedPath = await KoalaRecordingsManager.selectDir();
    console.log('[fs] selected new directory');
    if (selectedPath.path) {
      settings.set('selectedDirectory', selectedPath.path);
      this.runTaskNow();
    }
  }
}

export const recordingFilesService = new RecordingFilesService();
