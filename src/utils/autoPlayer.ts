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
      { note: "C4", time: 0, duration: 0.5 },
      { note: "C4", time: 0.5, duration: 0.5 },
      { note: "G4", time: 1, duration: 0.5 },
      { note: "G4", time: 1.5, duration: 0.5 },
      { note: "A4", time: 2, duration: 0.5 },
      { note: "A4", time: 2.5, duration: 0.5 },
      { note: "G4", time: 3, duration: 1 },
      { note: "F4", time: 4, duration: 0.5 },
      { note: "F4", time: 4.5, duration: 0.5 },
      { note: "E4", time: 5, duration: 0.5 },
      { note: "E4", time: 5.5, duration: 0.5 },
      { note: "D4", time: 6, duration: 0.5 },
      { note: "D4", time: 6.5, duration: 0.5 },
      { note: "C4", time: 7, duration: 1 },
    ]
  },
  {
    name: "生日快乐",
    tempo: 100,
    notes: [
      { note: "C4", time: 0, duration: 0.5 },
      { note: "C4", time: 0.5, duration: 0.5 },
      { note: "D4", time: 1, duration: 1 },
      { note: "C4", time: 2, duration: 1 },
      { note: "F4", time: 3, duration: 1 },
      { note: "E4", time: 4, duration: 2 },
      { note: "C4", time: 6, duration: 0.5 },
      { note: "C4", time: 6.5, duration: 0.5 },
      { note: "D4", time: 7, duration: 1 },
      { note: "C4", time: 8, duration: 1 },
      { note: "G4", time: 9, duration: 1 },
      { note: "F4", time: 10, duration: 2 },
    ]
  },
  {
    name: "欢乐颂",
    tempo: 120,
    notes: [
      { note: "E4", time: 0, duration: 0.5 },
      { note: "E4", time: 0.5, duration: 0.5 },
      { note: "F4", time: 1, duration: 0.5 },
      { note: "G4", time: 1.5, duration: 0.5 },
      { note: "G4", time: 2, duration: 0.5 },
      { note: "F4", time: 2.5, duration: 0.5 },
      { note: "E4", time: 3, duration: 0.5 },
      { note: "D4", time: 3.5, duration: 0.5 },
      { note: "C4", time: 4, duration: 0.5 },
      { note: "C4", time: 4.5, duration: 0.5 },
      { note: "D4", time: 5, duration: 0.5 },
      { note: "E4", time: 5.5, duration: 0.5 },
      { note: "E4", time: 6, duration: 0.5 },
      { note: "D4", time: 6.5, duration: 0.5 },
      { note: "D4", time: 7, duration: 1 },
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