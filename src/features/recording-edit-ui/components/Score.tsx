import { MidiRepresentation } from '@/domain/midi/midi';
import { useEffect, useRef } from 'react';
import { scoreGenerator } from '../services/score-generator.service';

type ScoreProps = {
  midi: MidiRepresentation;
};

const Score = ({ midi }: ScoreProps) => {
  const rendered = useRef(false); // bypass strict mode
  useEffect(() => {
    async function draw() {
      await document.fonts.ready;
      const score = scoreGenerator.generate(midi);
      score.draw();
    }
    if (midi && !rendered.current) draw();
    rendered.current = true;
  }, [midi]);

  return <div id="score"></div>;
};

export default Score;
