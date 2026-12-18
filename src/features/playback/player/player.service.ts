import KoalaRecordingsManager from '@/core/infra/capacitor/koala-recordings-plugin/koala-recordings.plugin';
import { midiFilesService } from '@/domain/midi/midi-files.service';
import { Midi } from '@tonejs/midi';
import * as Tone from 'tone';

class TonePlayer {
  private started = false;
  constructor() {}

  private async start() {
    if (!this.started) {
      await Tone.start();
      this.started = true;
    }
  }

  async play(uri: string) {
    try {
      await this.start();
      let midi = midiFilesService.getMidi(uri);
      if (!midi) {
        const bufferStr = (await KoalaRecordingsManager.readFile({ uri })).data;
        if (!bufferStr) return;
        const rawBuffer = Uint8Array.fromBase64(bufferStr);
        midi = new Midi(rawBuffer);
        midiFilesService.setMidi(uri, midi);
      }
      this.playMidi(midi);
      return midi;
    } catch (e) {
      console.error(e);
    }
  }

  private playMidi(midi: Midi) {
    const now = Tone.now() + 0.5;
    const synths: Tone.PolySynth[] = [];
    console.log('playback start');
    let playbackEnd = 0;
    midi.tracks.forEach((track) => {
      //create a synth for each track
      const synth = new Tone.PolySynth(Tone.Synth, {
        envelope: {
          attack: 0.02,
          decay: 0.1,
          sustain: 0.3,
          release: 1,
        },
      }).toDestination();
      synths.push(synth);
      //schedule all of the events
      track.notes.forEach((note) => {
        synth.triggerAttackRelease(note.name, note.duration, note.time + now, note.velocity);
        playbackEnd = Math.max(playbackEnd, note.time + note.duration);
      });
    });

    setTimeout(
      () => {
        synths.forEach((synth) => {
          synth.dispose();
        });
        console.log('playback finished');
      },
      (playbackEnd + 1) * 1000,
    );
  }
}

export const player = new TonePlayer();
