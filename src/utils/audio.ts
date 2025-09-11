import * as Tone from 'tone';

export interface Note {
  name: string;
  frequency: number;
  key: string;
  type: 'white' | 'black';
}

export const NOTES: Note[] = [
  // 第一个八度 (C3-B3)
  { name: 'C3', frequency: 130.81, key: 'z', type: 'white' },
  { name: 'C#3', frequency: 138.59, key: '1', type: 'black' },
  { name: 'D3', frequency: 146.83, key: 'x', type: 'white' },
  { name: 'D#3', frequency: 155.56, key: '2', type: 'black' },
  { name: 'E3', frequency: 164.81, key: 'c', type: 'white' },
  { name: 'F3', frequency: 174.61, key: 'v', type: 'white' },
  { name: 'F#3', frequency: 185.00, key: '3', type: 'black' },
  { name: 'G3', frequency: 196.00, key: 'b', type: 'white' },
  { name: 'G#3', frequency: 207.65, key: '4', type: 'black' },
  { name: 'A3', frequency: 220.00, key: 'n', type: 'white' },
  { name: 'A#3', frequency: 233.08, key: '5', type: 'black' },
  { name: 'B3', frequency: 246.94, key: 'm', type: 'white' },
  // 第二个八度 (C4-B4)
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
  // 第三个八度 (C5-C6)
  { name: 'C5', frequency: 523.25, key: 'k', type: 'white' },
  { name: 'C#5', frequency: 554.37, key: '6', type: 'black' },
  { name: 'D5', frequency: 587.33, key: 'l', type: 'white' },
  { name: 'D#5', frequency: 622.25, key: '7', type: 'black' },
  { name: 'E5', frequency: 659.25, key: ';', type: 'white' },
  { name: 'F5', frequency: 698.46, key: "'", type: 'white' },
  { name: 'F#5', frequency: 739.99, key: '8', type: 'black' },
  { name: 'G5', frequency: 783.99, key: 'Enter', type: 'white' },
  { name: 'G#5', frequency: 830.61, key: '9', type: 'black' },
  { name: 'A5', frequency: 880.00, key: '[', type: 'white' },
  { name: 'A#5', frequency: 932.33, key: '0', type: 'black' },
  { name: 'B5', frequency: 987.77, key: ']', type: 'white' },
  { name: 'C6', frequency: 1046.50, key: '\\', type: 'white' },
];

export class AudioEngine {
  private synth: Tone.PolySynth;
  private isInitialized: boolean = false;
  private reverb: Tone.Reverb;
  private compressor: Tone.Compressor;

  constructor() {
    // 创建效果链 - 模拟钢琴在房间中的自然回响
    this.reverb = new Tone.Reverb({
      decay: 3.2,     // 较长的混响时间，模拟音乐厅
      wet: 0.25,      // 适中的混响量
      preDelay: 0.015  // 轻微的预延迟，增加空间感
    }).toDestination();
    
    this.compressor = new Tone.Compressor({
      threshold: -20,
      ratio: 8,
      attack: 0.003,
      release: 0.25
    });
    
    // 创建合成器并连接效果链 - 优化的Synth
    this.synth = new Tone.PolySynth(Tone.Synth);
    this.synth.connect(this.compressor);
    this.compressor.connect(this.reverb);
    
    this.setPianoSound();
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

  setPianoSound(): void {
    // 优化钢琴音色 - 专注于包络和效果的配合
    this.synth.set({
      oscillator: { 
        type: 'triangle'  // 三角波比正弦波有更多泛音，比锯齿波更柔和
      },
      envelope: { 
        attack: 0.003,   // 极快的起音，模拟琴锤敲击琴弦
        decay: 0.12,     // 快速初始衰减
        sustain: 0.35,   // 适中的持续音
        release: 2.0     // 较长的释音，模拟真实钢琴的共鸣
      }
    });
  }

  getSynth(): Tone.PolySynth {
    return this.synth;
  }

  dispose(): void {
    this.synth.dispose();
    this.reverb.dispose();
    this.compressor.dispose();
  }
}