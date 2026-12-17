import { StoreQueryDefinition } from '@/core/db/queries-helper';
import { StoreTables } from '@/core/db/store-constants';
import { RecordingResult } from '@/domain/recordings/recordings';
import { ParamValues } from 'tinybase/with-schemas';

const fetchRecordingsQuery = new StoreQueryDefinition<ParamValues, RecordingResult, StoreTables.Recordings>(
  'fetchRecordings',
  StoreTables.Recordings,
  ({ select, join, where }) => {
    join(StoreTables.RecordingsMetadata, (getCell, rowId) => rowId).as('metadata');
    select('name');
    select('createdAt');
    select('updatedAt');
    select('metadata', 'projectId');
    where((getCell) => !getCell('metadata', 'deletedBy'));
  },
);

export default fetchRecordingsQuery;
