import { KoalaRecordingsManagerReadFile } from '@/core/infra/capacitor/koala-recordings-plugin/streaming';
import { MidiRepresentation } from '@/domain/midi/midi';
import { midiFilesService } from '@/domain/midi/midi-files.service';
import { Midi } from '@tonejs/midi';
import * as Tone from 'tone';

class TonePlayer {
  private synths: Tone.PolySynth[] = [];
  private eventIds: number[] = [];
  private resolvePlayback?: (completed: boolean) => void;

  async play(uri: string) {
    try {
      this.cleanup(false);
      await this.start();
      let midi = await this.getMidi(uri);
      if (!midi) return;
      return this.playMidi(midi);
    } catch (e) {
      console.error(e);
    }
  }

  async fetchMidi(uri: string) {
    console.log('[player] fetching file content', uri);
    const bufferStr = await KoalaRecordingsManagerReadFile(uri);
    if (!bufferStr) return;
    const rawBuffer = Uint8Array.fromBase64(bufferStr);
    const midi = new Midi(rawBuffer);
    const midiRepresentation = this.toRepresentation(midi);
    midiFilesService.setMidiFile(uri, midiRepresentation);
    console.log('[player] midi cache set', uri);
    return midi;
  }

  private async start() {
    if (Tone.getContext().state !== 'running') {
      await Tone.start();
    }
  }

  private async getMidi(uri: string) {
    let midi = midiFilesService.getMidiFile(uri);
    if (midi) {
      return this.fromRepresentation(midi);
    }
    return this.fetchMidi(uri);
  }

  private playMidi(midi: Midi): Promise<boolean> {
    const transport = Tone.getTransport();

    transport.stop();
    transport.position = 0;

    this.synths = [];
    this.eventIds = [];
    let playbackEnd = 0;

    console.log('[playback] start');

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
      this.synths.push(synth);
      //schedule all of the events
      track.notes.forEach((note) => {
        playbackEnd = Math.max(playbackEnd, note.time + note.duration);

        const attackId = transport.schedule((time) => {
          synth.triggerAttack(note.name, time, note.velocity);
        }, note.time);

        const releaseId = transport.schedule((time) => {
          synth.triggerRelease(note.name, time);
        }, note.time + note.duration);

        this.eventIds.push(attackId, releaseId);
      });
    });

    return new Promise((resolve) => {
      this.resolvePlayback = resolve;

      const endId = transport.scheduleOnce(() => {
        this.cleanup(true);
        console.log('[playback] finished');
      }, playbackEnd + 1);

      this.eventIds.push(endId);

      transport.start();
    });
  }

  private cleanup(completed: boolean) {
    const transport = Tone.getTransport();

    transport.stop();
    transport.position = 0;

    this.eventIds.forEach((id) => transport.clear(id));
    this.eventIds = [];

    this.synths.forEach((synth) => synth.dispose());
    this.synths = [];

    const resolve = this.resolvePlayback;
    this.resolvePlayback = undefined;

    resolve?.(completed);
  }

  public stop() {
    this.cleanup(false);
    console.log('[playback] stopped');
  }

  private toRepresentation(midi: Midi): MidiRepresentation {
    const json = midi.toJSON();
    const midiRep: MidiRepresentation = { ...json, duration: midi.duration, durationTicks: midi.durationTicks };
    return midiRep;
  }

  private fromRepresentation(midiRep: MidiRepresentation): Midi {
    const midi = new Midi();
    midi.fromJSON(midiRep);
    return midi;
  }
}

export const player = new TonePlayer();
