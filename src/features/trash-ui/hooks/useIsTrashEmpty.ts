import { useQueryResultIds } from '@/core/db/queries-helper';
import useLoadQuery from '@/shared/hooks/useLoadQuery';
import fetchDeletedRecordingsQuery from '../queries/fetchDeletedRecordingsQuery';

export default function useIsTrashEmpty() {
  useLoadQuery(fetchDeletedRecordingsQuery, {});
  return useQueryResultIds(fetchDeletedRecordingsQuery).length === 0;
}
