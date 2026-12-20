import { WithId } from '@/core/db/types';
import { FileResult } from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { CellSchema, Id } from 'tinybase/with-schemas';

export type RecordingFileRow = Omit<FileResult, 'filename'> & {
  name: string;
  extension: string;
};

export const deletionTypes = ['app', 'fs'] as const;
export type DeletionType = (typeof deletionTypes)[number];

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
  deletedBy?: 'app' | 'fs';
  description?: string;
  displayname?: string;
};

export const recordingsMetadataSchema = {
  projectId: { type: 'string', required: true },
  deletedBy: { enum: deletionTypes },
  displayname: { type: 'string' },
  description: { type: 'string' },
} as const satisfies Record<keyof RecordingMetadataRow, CellSchema>;

export type Recording = WithId<RecordingFileRow & RecordingMetadataRow>;

export type RecordingResult = WithId<Pick<Recording, 'name' | 'createdAt' | 'updatedAt'>>;
