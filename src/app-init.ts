import { startDbListeners } from './core/db/store-listeners';
import { schedule } from './core/tasks/scheduler.service';
import { recordingsService } from './domain/recordings/recordings.service';

export function appInit() {
  console.debug('[app-init] app starting...');

  schedule.start();
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().then((isPersisted) => {
      console.debug(`[app-init] persisted storage granted: ${isPersisted}`);
    });
  }
  // always run fetch at start
  recordingsService.runFetchNow();

  startDbListeners();
}
