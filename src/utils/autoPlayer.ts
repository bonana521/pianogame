import { NOTES } from './audio';

export interface SongNote {
  note: string;
  time: number;
  duration: number;
}

export interface Song {
  name: string;
  notes: SongNote[];
  tempo: number;
}

export const SONGS: Song[] = [
  {
    name: "小星星",
    tempo: 120,
    notes: [
      { note: "C4", time: 0, duration: 0.4 },
      { note: "C4", time: 0.5, duration: 0.4 },
      { note: "G4", time: 1, duration: 0.4 },
      { note: "G4", time: 1.5, duration: 0.4 },
      { note: "A4", time: 2, duration: 0.4 },
      { note: "A4", time: 2.5, duration: 0.4 },
      { note: "G4", time: 3, duration: 0.8 },
      { note: "F4", time: 4, duration: 0.4 },
      { note: "F4", time: 4.5, duration: 0.4 },
      { note: "E4", time: 5, duration: 0.4 },
      { note: "E4", time: 5.5, duration: 0.4 },
      { note: "D4", time: 6, duration: 0.4 },
      { note: "D4", time: 6.5, duration: 0.4 },
      { note: "C4", time: 7, duration: 0.8 },
    ]
  },
  {
    name: "生日快乐",
    tempo: 90,
    notes: [
      { note: "C4", time: 0, duration: 0.4 },
      { note: "C4", time: 0.5, duration: 0.4 },
      { note: "D4", time: 1, duration: 0.8 },
      { note: "C4", time: 2, duration: 0.8 },
      { note: "F4", time: 3, duration: 0.8 },
      { note: "E4", time: 4, duration: 1.6 },
      { note: "C4", time: 6, duration: 0.4 },
      { note: "C4", time: 6.5, duration: 0.4 },
      { note: "D4", time: 7, duration: 0.8 },
      { note: "C4", time: 8, duration: 0.8 },
      { note: "G4", time: 9, duration: 0.8 },
      { note: "F4", time: 10, duration: 1.6 },
    ]
  },
  {
    name: "欢乐颂",
    tempo: 110,
    notes: [
      { note: "E4", time: 0, duration: 0.4 },
      { note: "E4", time: 0.5, duration: 0.4 },
      { note: "F4", time: 1, duration: 0.4 },
      { note: "G4", time: 1.5, duration: 0.4 },
      { note: "G4", time: 2, duration: 0.4 },
      { note: "F4", time: 2.5, duration: 0.4 },
      { note: "E4", time: 3, duration: 0.4 },
      { note: "D4", time: 3.5, duration: 0.4 },
      { note: "C4", time: 4, duration: 0.4 },
      { note: "C4", time: 4.5, duration: 0.4 },
      { note: "D4", time: 5, duration: 0.4 },
      { note: "E4", time: 5.5, duration: 0.4 },
      { note: "E4", time: 6, duration: 0.4 },
      { note: "D4", time: 6.5, duration: 0.4 },
      { note: "D4", time: 7, duration: 0.8 },
    ]
  },
  {
    name: "玛丽有只小羊羔",
    tempo: 100,
    notes: [
      { note: "E4", time: 0, duration: 0.4 },
      { note: "D4", time: 0.5, duration: 0.4 },
      { note: "C4", time: 1, duration: 0.4 },
      { note: "D4", time: 1.5, duration: 0.4 },
      { note: "E4", time: 2, duration: 0.4 },
      { note: "E4", time: 2.5, duration: 0.4 },
      { note: "E4", time: 3, duration: 0.8 },
      { note: "D4", time: 4, duration: 0.4 },
      { note: "D4", time: 4.5, duration: 0.4 },
      { note: "D4", time: 5, duration: 0.8 },
      { note: "E4", time: 6, duration: 0.4 },
      { note: "G4", time: 6.5, duration: 0.4 },
      { note: "G4", time: 7, duration: 0.8 },
    ]
  },
  {
    name: "两只老虎",
    tempo: 110,
    notes: [
      { note: "C4", time: 0, duration: 0.4 },
      { note: "D4", time: 0.5, duration: 0.4 },
      { note: "E4", time: 1, duration: 0.4 },
      { note: "C4", time: 1.5, duration: 0.4 },
      { note: "E4", time: 2, duration: 0.4 },
      { note: "F4", time: 2.5, duration: 0.4 },
      { note: "G4", time: 3, duration: 0.8 },
      { note: "G4", time: 4, duration: 0.4 },
      { note: "A4", time: 4.5, duration: 0.4 },
      { note: "G4", time: 5, duration: 0.4 },
      { note: "E4", time: 5.5, duration: 0.4 },
      { note: "C4", time: 6, duration: 0.4 },
      { note: "G4", time: 6.5, duration: 0.4 },
      { note: "E4", time: 7, duration: 0.4 },
      { note: "C4", time: 7.5, duration: 0.4 },
    ]
  },
  {
    name: "茉莉花",
    tempo: 80,
    notes: [
      { note: "E4", time: 0, duration: 0.8 },
      { note: "G4", time: 1, duration: 0.8 },
      { note: "A4", time: 2, duration: 1.6 },
      { note: "E4", time: 4, duration: 0.8 },
      { note: "G4", time: 5, duration: 0.8 },
      { note: "A4", time: 6, duration: 1.6 },
      { note: "B4", time: 8, duration: 0.8 },
      { note: "A4", time: 9, duration: 0.8 },
      { note: "G4", time: 10, duration: 1.6 },
    ]
  },
  {
    name: "卡农",
    tempo: 85,
    notes: [
      { note: "C4", time: 0, duration: 0.8 },
      { note: "E4", time: 1, duration: 0.8 },
      { note: "G4", time: 2, duration: 0.8 },
      { note: "A4", time: 3, duration: 0.8 },
      { note: "B4", time: 4, duration: 0.8 },
      { note: "G4", time: 5, duration: 0.8 },
      { note: "E4", time: 6, duration: 0.8 },
      { note: "C4", time: 7, duration: 0.8 },
      { note: "G3", time: 8, duration: 0.8 },
      { note: "C4", time: 9, duration: 0.8 },
      { note: "E4", time: 10, duration: 0.8 },
      { note: "G4", time: 11, duration: 1.6 },
    ]
  },
  {
    name: "天空之城",
    tempo: 80,
    notes: [
      { note: "G4", time: 0, duration: 0.8 },
      { note: "E4", time: 1, duration: 0.8 },
      { note: "D4", time: 2, duration: 0.8 },
      { note: "E4", time: 3, duration: 0.8 },
      { note: "G4", time: 4, duration: 0.8 },
      { note: "A4", time: 5, duration: 0.8 },
      { note: "B4", time: 6, duration: 1.6 },
      { note: "A4", time: 8, duration: 0.8 },
      { note: "G4", time: 9, duration: 0.8 },
      { note: "E4", time: 10, duration: 0.8 },
      { note: "D4", time: 11, duration: 0.8 },
      { note: "C4", time: 12, duration: 1.6 },
    ]
  }
];

export class AutoPlayer {
  private isPlaying: boolean = false;
  private timeouts: number[] = [];

  async playSong(
    song: Song,
    playNote: (noteName: string) => void,
    stopNote: (noteName: string) => void
  ): Promise<void> {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    this.timeouts = [];

    const beatDuration = 60 / song.tempo;

    for (const songNote of song.notes) {
      const timeout = window.setTimeout(() => {
        if (this.isPlaying) {
          const noteInfo = NOTES.find(n => n.name === songNote.note);
          if (noteInfo) {
            playNote(songNote.note);
            
            setTimeout(() => {
              stopNote(songNote.note);
            }, songNote.duration * beatDuration * 1000);
          }
        }
      }, songNote.time * beatDuration * 1000);

      this.timeouts.push(timeout);
    }

    const totalDuration = Math.max(...song.notes.map(n => n.time + n.duration)) * beatDuration * 1000;
    setTimeout(() => {
      this.stop();
    }, totalDuration);
  }

  stop(): void {
    this.isPlaying = false;
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.timeouts = [];
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}