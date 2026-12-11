import { createNativeDbPersister, loadFsService } from '@/core/db/native/native-db-persister';
import { createQueries, createStore } from 'tinybase/with-schemas';
import { NATIVE_STORE_EXCLUDE } from './store-constants';
import { storeTablesSchema, storeValuesSchema } from './store-schema';

console.log(`[db] create store`);

const rawStore = createStore();
const { main: storePersister, native: nativeStorePersister } = createNativeDbPersister(
  rawStore,
  'koala-store',
  NATIVE_STORE_EXCLUDE,
);

await storePersister.load();

// if stores are empty, try loading the native one
if (rawStore.getTableIds().length === 0 && nativeStorePersister) {
  console.log('[db] empty store detected, checking native source');
  await loadFsService();
  await nativeStorePersister.load();
  console.log('[db] done');
}

// APPLY SCHEMA

export const store = rawStore.setSchema(storeTablesSchema, storeValuesSchema);
export const storeQueries = createQueries(store);

console.log('[db] stores initialized');

// START

await storePersister.startAutoSave();
console.log('[db] auto save started');

// start native persisters outside of this file
export function getNativePersisters() {
  return {
    nativeStorePersister,
  };
}
