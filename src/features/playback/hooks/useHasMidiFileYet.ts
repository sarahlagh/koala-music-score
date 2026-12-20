import { SID, StoreTables } from '@/core/db/store-constants';
import { useHasStoreCell } from '@/core/db/ui-hooks';
import { Id } from 'tinybase/with-schemas';

export default function useHasMidiFileYet(rowId: Id) {
  return useHasStoreCell<StoreTables.MidiFiles, 'midi'>(StoreTables.MidiFiles, rowId, 'midi', SID.store);
}
