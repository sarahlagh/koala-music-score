import { WithId } from '@/core/db/types';
import { FileResult } from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { CellSchema, Id } from 'tinybase/with-schemas';

export type RecordingFileRow = FileResult;

export const recordingsSchema = {
  name: { type: 'string', required: true },
  extension: { type: 'string', required: true },
  uri: { type: 'string', required: true },
  createdAt: { type: 'number', required: true },
  updatedAt: { type: 'number', required: true },
  size: { type: 'number', required: true },
  hash: { type: 'string', required: true },
} as const satisfies Record<keyof RecordingFileRow, CellSchema>;

export type RecordingMetadataRow = {
  projectId: Id;
};

export const recordingsMetadataSchema = {
  projectId: { type: 'string', required: true },
} as const satisfies Record<keyof RecordingMetadataRow, CellSchema>;

export type RecordingResult = WithId<Pick<RecordingFileRow, 'name' | 'createdAt' | 'updatedAt'>>;
