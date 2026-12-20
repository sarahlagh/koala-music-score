import { Note } from '@/domain/midi/midi';

export class Phrase {
  private bar: string[] = [];
  constructor() {}

  add(chord: string | Note[]) {
    if (Array.isArray(chord)) {
      if (chord.length > 1) {
        this.bar.push(`(${chord.map((c) => `${c.name}`).join(' ')})/q`);
      } else if (chord.length > 0) {
        this.bar.push(`${chord[0].name}/q`);
      }
    } else {
      this.bar.push(chord);
    }
  }

  ticks() {
    return this.bar.length;
  }

  toString() {
    return this.bar.join(', ');
  }
}

export type ScoreDefinition = {
  staves: {
    tsign: string;
    phrase: Phrase;
    clef: string;
  }[];
};
