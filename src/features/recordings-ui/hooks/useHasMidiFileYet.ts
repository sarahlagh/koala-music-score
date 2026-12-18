import { SID, StoreTables } from '@/core/db/store-constants';
import { useHasCell } from '@/core/db/ui-hooks';
import { Id } from 'tinybase/with-schemas';

export default function useHasMidiFileYet(rowId: Id) {
  return useHasCell<StoreTables.MidiFiles, 'midi'>(StoreTables.MidiFiles, rowId, 'midi', SID.store);
}
