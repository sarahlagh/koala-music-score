import { MidiRepresentation } from '@/domain/midi/midi';
import { useCallback, useEffect, useRef, useState } from 'react';
import { EasyScore } from 'vexflow/bravura';
import { scoreGenerator } from '../services/score-generator.service';

type ScoreProps = {
  midi: MidiRepresentation;
};

const Score = ({ midi }: ScoreProps) => {
  const [redrawIdx, setRedrawIdx] = useState(0);
  const scoreRef = useRef<EasyScore | null>(null);

  const draw = useCallback(() => {
    // clear previous drawing
    console.log('[score] clearing score');
    if (scoreRef.current) scoreRef.current.reset();
    const el = document.getElementById('score');
    for (const child of el?.childNodes || []) el?.removeChild(child);
    // create new
    console.log('[score] drawing new score');
    const scoreDef = scoreGenerator.generate(midi);
    console.debug('[score] generated score definition', scoreDef);
    try {
      scoreRef.current = scoreGenerator.toVexScore(scoreDef);
      scoreRef.current.draw();
    } catch (e) {
      console.error(e);
    }
  }, [midi]);

  useEffect(() => {
    async function waitForFonts() {
      await document.fonts.ready;
      console.log('[score] fonts ready');
      draw();
    }
    waitForFonts();
  }, [draw]);

  useEffect(() => {
    if (redrawIdx > 0) draw();
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [draw, redrawIdx]);

  return (
    <>
      <div id="score"></div>
      <button onClick={() => setRedrawIdx(redrawIdx + 1)}>redraw</button>
    </>
  );
};

export default Score;
