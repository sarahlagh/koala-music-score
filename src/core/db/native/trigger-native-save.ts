import { getNativePersisters } from '../store';

export async function triggerNativeSave() {
  const { nativeStorePersister } = getNativePersisters();
  if (nativeStorePersister === null) {
    return;
  }
  console.log('[db] start native storage backup...');
  return nativeStorePersister
    .save()
    .then(() => {
      console.log('[db] native storage backup done');
    })
    .catch((e) => {
      console.error('[db] caught error saving to native store', e);
    });
}
