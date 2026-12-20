import { MidiRepresentation } from '@/domain/midi/midi';
import { VexFlow as VF } from 'vexflow/bravura';

class ScoreGeneratorService {
  public generate(midi: MidiRepresentation) {
    const score = VF.EasyScore.create({
      renderer: { elementId: 'score', width: 360, height: 160 },
    });
    const voice = score.voice(score.notes('C4/w'));
    score
      .system({ width: 320 })
      .addStave({ voices: [voice] })
      .addClef('treble')
      .addTimeSignature('4/4');
    return score;
  }
}

export const scoreGenerator = new ScoreGeneratorService();
