import { CellSchema } from 'tinybase/with-schemas';

export type MidiFileRow = {
  midi: string;
};

export const midiFilesSchema = {
  midi: { type: 'string', required: true },
} as const satisfies Record<keyof MidiFileRow, CellSchema>;
