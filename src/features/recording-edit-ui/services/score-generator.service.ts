import { MidiRepresentation, Note } from '@/domain/midi/midi';
import { EasyScore, VexFlow as VF } from 'vexflow/bravura';
import { Phrase, ScoreDefinition } from './types';

function compareTimes(a: number, b: number, precision: number) {
  return Math.abs(a - b) <= precision;
}

const precision = 0.2; // can be param

class ScoreGeneratorService {
  public toVexScore(scoreDef: ScoreDefinition): EasyScore {
    let score = VF.EasyScore.create({
      renderer: { elementId: 'score', width: 360, height: 160 },
    });
    let system = score.system({ width: 320 });
    scoreDef.staves.forEach((staveDef) => {
      const voice = score.voice(score.notes(staveDef.phrase.toString()));
      system
        .addStave({ voices: [voice] })
        .addClef(staveDef.clef)
        .addTimeSignature(staveDef.tsign);
    });
    return score;
  }

  public generate(midi: MidiRepresentation): ScoreDefinition {
    const scoreDef: ScoreDefinition = {
      staves: [],
    };
    let tsign = '4/4';
    if (midi.header.timeSignatures.length === 2) {
      tsign = `${midi.header.timeSignatures[0]}/${midi.header.timeSignatures[1]}`;
    }
    midi.tracks.forEach((track) => {
      const phrase = new Phrase();
      let chord: Note[] = [];
      for (const note of track.notes) {
        if (chord.length === 0) {
          chord.push(note);
        } else if (compareTimes(chord[0].time, note.time, precision)) {
          chord.push(note);
        } else {
          phrase.add(chord);
          chord.length = 0;
          chord.push(note);
        }
      }
      phrase.add(chord);

      if (phrase.ticks() < 4) {
        phrase.add('B4/q/r'); // TODO dynamic
      }
      // TODO account for duration

      console.debug('phrase', phrase);
      scoreDef.staves.push({
        phrase,
        clef: 'treble',
        tsign,
      });
    });
    return scoreDef;
  }
}

export const scoreGenerator = new ScoreGeneratorService();
