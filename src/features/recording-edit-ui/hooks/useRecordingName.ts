import { SID, StoreTables } from '@/core/db/store-constants';
import { useStoreCell } from '@/core/db/ui-hooks';

export default function useRecordingName(recordingId?: string | null) {
  if (!recordingId) return '';
  const displayName = useStoreCell<StoreTables.RecordingsMetadata, 'displayname'>(
    StoreTables.RecordingsMetadata,
    recordingId,
    'displayname',
    SID.store,
  );
  const name = useStoreCell<StoreTables.Recordings, 'name'>(StoreTables.Recordings, recordingId, 'name', SID.store);
  return displayName || name;
}
