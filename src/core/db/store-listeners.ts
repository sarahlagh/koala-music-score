import { startStoreChangesListeners, stopStoreChangesListeners } from './native/store-change-listeners';

export function startDbListeners() {
  console.log('[db] starting all listeners');
  startStoreChangesListeners();
}

export function stopDbListeners() {
  console.log('[db] stopping all listeners');
  stopStoreChangesListeners();
}

export function disableListeners(callback: () => void) {
  stopDbListeners();
  try {
    callback();
  } finally {
    startDbListeners();
  }
}
