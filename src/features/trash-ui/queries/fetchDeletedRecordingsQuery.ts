import { StoreQueryDefinition } from '@/core/db/queries-helper';
import { StoreTables } from '@/core/db/store-constants';
import { WithId } from '@/core/db/types';
import { Recording } from '@/domain/recordings/recordings';
import { ParamValues } from 'tinybase/with-schemas';

export type DeletedRecordingResult = WithId<
  Required<Pick<Recording, 'projectId' | 'name' | 'extension' | 'deletedBy'>>
>;

const fetchDeletedRecordingsQuery = new StoreQueryDefinition<
  ParamValues,
  DeletedRecordingResult,
  StoreTables.RecordingsMetadata
>('fetchDeletedRecordings', StoreTables.RecordingsMetadata, ({ select, join, where }) => {
  join(StoreTables.Recordings, (getCell, rowId) => rowId).as('file');

  select('projectId');
  select('file', 'name');
  select('file', 'extension');
  select('deletedBy');

  select((getCell) => {
    const displayname = getCell('displayname');
    if (displayname) return displayname as string;
    return getCell('file', 'name') as string;
  }).as('name');

  where((getCell) => getCell('deletedBy') !== undefined);
});

export default fetchDeletedRecordingsQuery;
