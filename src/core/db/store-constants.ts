import { StoreTablesType } from './store-schema';
import { TableIdFromSchema } from './types';

export enum StoreTables {
  Logs = 'logs',
  Tasks = 'tasks',
  // Recordings = 'recordings',
  // RecordingsMetadata = 'recordings_metadata',
  // Projects = 'projects',
}
// export const NATIVE_STORE_EXCLUDE = [StoreTables.Logs, StoreTables.Recordings];
export const NATIVE_STORE_EXCLUDE = [StoreTables.Logs, StoreTables.Tasks];
export const NATIVE_STORE_WATCH: TableIdFromSchema<StoreTablesType>[] = [];

export enum SID {
  store = 'store',
}
