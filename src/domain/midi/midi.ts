import { CellSchema } from 'tinybase/with-schemas';

/** interfaces from @tonejs/midi */
interface TempoEvent {
  ticks: number;
  bpm: number;
  time?: number;
}
interface TimeSignatureEvent {
  ticks: number;
  timeSignature: number[];
  measures?: number;
}
interface MetaEvent {
  text: string;
  type: string;
  ticks: number;
}
interface KeySignatureEvent {
  ticks: number;
  key: string;
  scale: string;
}

type Header = {
  name: string;
  ppq: number;
  meta: MetaEvent[];
  tempos: TempoEvent[];
  timeSignatures: TimeSignatureEvent[];
  keySignatures: KeySignatureEvent[];
};

interface Instrument {
  family: string;
  number: number;
  name: string;
}

interface ControlChange {
  number: number;
  ticks: number;
  time: number;
  value: number;
}
interface ControlChanges {
  [key: string]: ControlChange[];
  [key: number]: ControlChange[];
}

interface PitchBend {
  ticks: number;
  time: number;
  value: number;
}

export interface Note {
  time: number;
  midi: number;
  name: string;
  velocity: number;
  duration: number;
  ticks: number;
  durationTicks: number;
}

type Track = {
  name: string;
  notes: Note[];
  channel: number;
  instrument: Instrument;
  controlChanges: ControlChanges;
  pitchBends: PitchBend[];
  endOfTrackTicks?: number;
};

export type MidiRepresentation = {
  header: Header;
  tracks: Track[];
  duration: number;
  durationTicks: number;
};

export type MidiFileRow = {
  midi: string;
};

export const midiFilesSchema = {
  midi: { type: 'string', required: true },
} as const satisfies Record<keyof MidiFileRow, CellSchema>;
