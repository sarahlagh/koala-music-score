import { startDbListeners } from './core/db/store-listeners';
import { schedule } from './core/tasks/scheduler.service';
import { recordingFilesService } from './domain/recordings/recording-files.service';

export function appInit() {
  console.debug('[app-init] app starting...');

  schedule.start();
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().then((isPersisted) => {
      console.debug(`[app-init] persisted storage granted: ${isPersisted}`);
    });
  }
  // always run fetch at start
  recordingFilesService.runTaskNow();

  startDbListeners();
}
