import { StoreQueryDefinition } from '@/core/db/queries-helper';
import { StoreTables } from '@/core/db/store-constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import { ParamValues } from 'tinybase/with-schemas';

const fetchRecordingsQuery = new StoreQueryDefinition<ParamValues, RecordingResult, StoreTables.Recordings>(
  'fetchRecordings',
  StoreTables.Recordings,
  ({ select }) => {
    select('name');
    select('createdAt');
    select('updatedAt');
  },
);

export default fetchRecordingsQuery;
