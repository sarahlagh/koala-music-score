import { store } from '@/core/db/store';
import { StoreTables } from '@/core/db/store-constants';
import { Id } from 'tinybase/with-schemas';
import { MidiFileRow, MidiRepresentation } from './midi';

const M = StoreTables.MidiFiles;

class MidiFilesService {
  constructor() {}

  getMidiFile(rowId: Id): MidiRepresentation | undefined {
    const data = store.getCell(M, rowId, 'midi') as MidiFileRow['midi'];
    return data ? JSON.parse(data) : undefined;
  }

  setMidiFile(rowId: Id, midi: MidiRepresentation) {
    store.setRow(M, rowId, { midi: JSON.stringify(midi) });
  }

  clear(rowId: Id) {
    if (store.hasRow(M, rowId)) {
      store.delRow(M, rowId);
    }
  }
}

export const midiFilesService = new MidiFilesService();
