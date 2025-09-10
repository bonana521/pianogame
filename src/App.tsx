import React, { useState } from 'react';
import Piano from './components/Piano';
import { AudioEngine, NOTES } from './utils/audio';
import { AutoPlayer, SONGS } from './utils/autoPlayer';
import type { Song } from './utils/autoPlayer';
import './App.css';

const App: React.FC = () => {
  const [audioEngine] = useState(() => new AudioEngine());
  const [autoPlayer] = useState(() => new AutoPlayer());
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const playNote = async (noteName: string) => {
    const note = NOTES.find(n => n.name === noteName);
    if (note) {
      await audioEngine.initialize();
      audioEngine.playNote(note.frequency);
    }
  };

  const stopNote = (noteName: string) => {
    const note = NOTES.find(n => n.name === noteName);
    if (note) {
      audioEngine.stopNote(note.frequency);
    }
  };

  const handlePlaySong = async () => {
    if (!selectedSong || isPlaying) return;
    
    setIsPlaying(true);
    await autoPlayer.playSong(selectedSong, playNote, stopNote);
  };

  const handleStopSong = () => {
    autoPlayer.stop();
    setIsPlaying(false);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioEngine.setVolume(newVolume);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎹 在线钢琴游戏</h1>
        <p>使用键盘 A-K 键演奏，或点击琴键</p>
      </header>

      <div className="controls">
        <div className="song-selector">
          <label htmlFor="song-select">选择歌曲：</label>
          <select
            id="song-select"
            value={selectedSong?.name || ''}
            onChange={(e) => {
              const song = SONGS.find(s => s.name === e.target.value);
              setSelectedSong(song || null);
            }}
            disabled={isPlaying}
          >
            <option value="">-- 选择歌曲 --</option>
            {SONGS.map(song => (
              <option key={song.name} value={song.name}>
                {song.name}
              </option>
            ))}
          </select>
          
          <button
            onClick={handlePlaySong}
            disabled={!selectedSong || isPlaying}
            className="play-button"
          >
            ▶️ 播放
          </button>
          
          <button
            onClick={handleStopSong}
            disabled={!isPlaying}
            className="stop-button"
          >
            ⏹️ 停止
          </button>
        </div>

        <div className="volume-control">
          <label htmlFor="volume">音量：</label>
          <input
            type="range"
            id="volume"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
          />
          <span>{Math.round(volume * 100)}%</span>
        </div>
      </div>

      <main className="app-main">
        <Piano />
      </main>

      <footer className="app-footer">
        <div className="instructions">
          <h3>键盘映射：</h3>
          <div className="key-mapping">
            {NOTES.map(note => (
              <span key={note.key} className="key-map-item">
                <kbd>{note.key.toUpperCase()}</kbd> = {note.name}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App
