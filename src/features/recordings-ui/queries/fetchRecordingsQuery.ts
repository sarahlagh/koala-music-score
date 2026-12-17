import { StoreQueryDefinition } from '@/core/db/queries-helper';
import { StoreTables } from '@/core/db/store-constants';
import { RecordingResult } from '@/domain/recordings/recordings';

type FetchRecordingsQueryParam = {
  includeSoftDeleted?: boolean;
};

const fetchRecordingsQuery = new StoreQueryDefinition<
  FetchRecordingsQueryParam,
  RecordingResult,
  StoreTables.Recordings
>('fetchRecordings', StoreTables.Recordings, ({ select, join, where, param }) => {
  const params: FetchRecordingsQueryParam = {
    includeSoftDeleted: param('includeSoftDeleted') as boolean,
  };
  if (params.includeSoftDeleted === undefined) params.includeSoftDeleted = false;

  join(StoreTables.RecordingsMetadata, (getCell, rowId) => rowId).as('metadata');
  select('name');
  select('createdAt');
  select('updatedAt');
  select('metadata', 'projectId');
  select('metadata', 'deletedAt');
  if (!params.includeSoftDeleted) {
    where('metadata', 'deleted', false);
  }
});

export default fetchRecordingsQuery;
