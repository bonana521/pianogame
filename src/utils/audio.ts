import * as Tone from 'tone';

export interface Note {
  name: string;
  frequency: number;
  key: string;
  type: 'white' | 'black';
}

export const NOTES: Note[] = [
  { name: 'C4', frequency: 261.63, key: 'a', type: 'white' },
  { name: 'C#4', frequency: 277.18, key: 'w', type: 'black' },
  { name: 'D4', frequency: 293.66, key: 's', type: 'white' },
  { name: 'D#4', frequency: 311.13, key: 'e', type: 'black' },
  { name: 'E4', frequency: 329.63, key: 'd', type: 'white' },
  { name: 'F4', frequency: 349.23, key: 'f', type: 'white' },
  { name: 'F#4', frequency: 369.99, key: 't', type: 'black' },
  { name: 'G4', frequency: 392.00, key: 'g', type: 'white' },
  { name: 'G#4', frequency: 415.30, key: 'y', type: 'black' },
  { name: 'A4', frequency: 440.00, key: 'h', type: 'white' },
  { name: 'A#4', frequency: 466.16, key: 'u', type: 'black' },
  { name: 'B4', frequency: 493.88, key: 'j', type: 'white' },
  { name: 'C5', frequency: 523.25, key: 'k', type: 'white' },
];

export class AudioEngine {
  private synth: Tone.PolySynth;
  private isInitialized: boolean = false;

  constructor() {
    this.synth = new Tone.PolySynth(Tone.Synth).toDestination();
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;
    
    await Tone.start();
    this.isInitialized = true;
  }

  playNote(frequency: number, duration: number = 0.5): void {
    if (!this.isInitialized) return;
    
    this.synth.triggerAttackRelease(frequency, duration);
  }

  stopNote(frequency: number): void {
    if (!this.isInitialized) return;
    
    this.synth.triggerRelease(frequency);
  }

  setVolume(volume: number): void {
    this.synth.volume.value = Tone.gainToDb(volume);
  }

  getSynth(): Tone.PolySynth {
    return this.synth;
  }

  dispose(): void {
    this.synth.dispose();
  }
}