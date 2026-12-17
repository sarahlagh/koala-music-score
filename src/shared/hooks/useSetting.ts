import { SID } from '@/core/db/store-constants';
import { StoreValue, StoreValueType } from '@/core/db/store-schema';
import { useValue } from '@/core/db/ui-hooks';

export default function useSetting<S extends StoreValue>(setting: S): StoreValueType<S> {
  return useValue<S>(setting, SID.store);
}
