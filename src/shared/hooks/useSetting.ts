import { SID } from '@/core/db/store-constants';
import { StoreValue, StoreValueType } from '@/core/db/store-schema';
import { useStoreValue } from '@/core/db/ui-hooks';

export default function useSetting<S extends StoreValue>(setting: S): StoreValueType<S> {
  return useStoreValue<S>(setting, SID.store);
}
