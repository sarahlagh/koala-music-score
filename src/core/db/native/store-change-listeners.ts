import { appConfig } from '@/core/config';
import { plt } from '@/core/infra/platform.service';
import { schedule } from '@/core/tasks/scheduler.service';
import { TaskNames } from '@/core/tasks/tasks-registry';
import { Id, OptionalSchemas, Store } from 'tinybase/with-schemas';
import { store } from '../store';
import { NATIVE_STORE_WATCH } from '../store-constants';
import { TableIdFromSchema } from '../types';

const listeners: Id[] = [];

function addTablesListener<S extends OptionalSchemas>(_store: Store<S>, tableIds: TableIdFromSchema<S[0]>[]) {
  tableIds.forEach((tableId) => {
    const id = _store.addTableListener(
      tableId,
      () => schedule.in(appConfig.NATIVE_SAVE_THROTTLE, TaskNames.NATIVE_STORE_SAVE),
      true,
    );
    listeners.push(id);
  });
}

export function startStoreChangesListeners() {
  if (!plt.hasNativeSupport()) return;
  addTablesListener(store, NATIVE_STORE_WATCH);

  const id = store.addValuesListener(
    () => schedule.in(appConfig.NATIVE_SAVE_THROTTLE, TaskNames.NATIVE_STORE_SAVE),
    true,
  );
  listeners.push(id);
}

export function stopStoreChangesListeners() {
  listeners.forEach((l) => {
    store.delListener(l);
  });
  listeners.length = 0;
}
