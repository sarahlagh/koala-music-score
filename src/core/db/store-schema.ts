import { settingsSchema } from '@/core/settings/settings';
import { midiFilesSchema } from '@/domain/midi/midi';
import { recordingsMetadataSchema, recordingsSchema } from '@/domain/recordings/recordings';
import { ValueSchema } from 'tinybase/with-schemas';
import { logsSchema } from '../logs/logs';
import { tasksSchema } from '../tasks/tasks';
import { StoreTables } from './store-constants';
import {
  CellIdFromSchema,
  DefaultedValueFromSchema,
  SingleTableSchema,
  TableIdFromSchema,
  ValueIdFromSchema,
} from './types';

export const storeTablesSchema = {
  logs: logsSchema,
  tasks: tasksSchema,
  recordings: recordingsSchema,
  recordings_metadata: recordingsMetadataSchema,
  midi_files: midiFilesSchema, // eventually move to other store
} as const satisfies Record<StoreTables, SingleTableSchema>;

export const storeValuesSchema = {
  appVersion: { type: 'string', default: '0.0.1' },
  ...settingsSchema,
} as const satisfies Record<string, ValueSchema>;

// types

export type StoreTablesType = typeof storeTablesSchema;
export type StoreValuesType = typeof storeValuesSchema;
export type StoreType = [StoreTablesType, StoreValuesType];
export type StoreTableId = TableIdFromSchema<StoreTablesType>;
export type StoreValue = ValueIdFromSchema<StoreValuesType>;
export type StoreValueType<ValueId extends StoreValue> = DefaultedValueFromSchema<StoreValuesType, ValueId>;
export type StoreValues = {
  [key in StoreValue]: StoreValueType<key>;
};
export type StoreCellId<T extends StoreTableId> = CellIdFromSchema<StoreTablesType, T>;
