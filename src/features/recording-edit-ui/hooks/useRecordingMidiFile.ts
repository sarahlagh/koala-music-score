import { SID, StoreTables } from '@/core/db/store-constants';
import { useStoreCell } from '@/core/db/ui-hooks';
import { MidiRepresentation } from '@/domain/midi/midi';
import { Id } from 'tinybase/with-schemas';

export default function (rowId: Id) {
  const str = useStoreCell<StoreTables.MidiFiles, 'midi'>(StoreTables.MidiFiles, rowId, 'midi', SID.store);
  if (str) return JSON.parse(str) as MidiRepresentation;
  return undefined;
}
