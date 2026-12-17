import { StoreTablesType } from './store-schema';
import { TableIdFromSchema } from './types';

export enum StoreTables {
  Logs = 'logs',
  Tasks = 'tasks',
  Recordings = 'recordings',
  RecordingsMetadata = 'recordings_metadata',
  // Projects = 'projects',
}
export const NATIVE_STORE_EXCLUDE = [StoreTables.Logs, StoreTables.Tasks, StoreTables.Recordings];
export const NATIVE_STORE_WATCH: TableIdFromSchema<StoreTablesType>[] = [];

export type StoreQueriesId = 'store';
export enum SID {
  store = 'store',
}
