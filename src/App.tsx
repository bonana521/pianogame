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
        <p>体验钢琴演奏，支持自动演奏经典曲目</p>
      </header>

      <div className="controls">
        <div className="control-card">
          <h3>🎼 自动演奏</h3>
          <div className="song-controls">
            <select
              value={selectedSong?.name || ''}
              onChange={(e) => {
                const song = SONGS.find(s => s.name === e.target.value);
                setSelectedSong(song || null);
              }}
              disabled={isPlaying}
              className="song-select"
            >
              <option value="">选择歌曲...</option>
              {SONGS.map(song => (
                <option key={song.name} value={song.name}>
                  {song.name}
                </option>
              ))}
            </select>
            
            <div className="playback-controls">
              <button
                onClick={handlePlaySong}
                disabled={!selectedSong || isPlaying}
                className="play-btn"
              >
                ▶️ 播放
              </button>
              
              <button
                onClick={handleStopSong}
                disabled={!isPlaying}
                className="stop-btn"
              >
                ⏹️ 停止
              </button>
            </div>
          </div>
        </div>

        <div className="control-card">
          <h3>🔊 音量控制</h3>
          <div className="volume-control">
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
            <span className="volume-display">{Math.round(volume * 100)}%</span>
          </div>
        </div>
      </div>

      <main className="app-main">
        <Piano />
      </main>

      <footer className="app-footer">
        <div className="instructions">
          <h3>🎹 键盘映射</h3>
          <div className="key-mapping">
            <div className="octave-section">
              <h4>低音区 (C3-B3):</h4>
              <div className="key-row">
                {NOTES.filter(n => n.name.includes('3')).map(note => (
                  <span key={note.key} className="key-map-item">
                    <kbd>{note.key}</kbd> = {note.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="octave-section">
              <h4>中音区 (C4-B4):</h4>
              <div className="key-row">
                {NOTES.filter(n => n.name.includes('4')).map(note => (
                  <span key={note.key} className="key-map-item">
                    <kbd>{note.key}</kbd> = {note.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="octave-section">
              <h4>高音区 (C5-C6):</h4>
              <div className="key-row">
                {NOTES.filter(n => n.name.includes('5') || n.name.includes('6')).map(note => (
                  <span key={note.key} className="key-map-item">
                    <kbd>{note.key}</kbd> = {note.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App
