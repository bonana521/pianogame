import React, { useState, useCallback, useEffect } from 'react';
import PianoKey from './PianoKey';
import { AudioEngine, NOTES } from '../utils/audio';
import '../styles/Piano.css';

const Piano: React.FC = () => {
  const [audioEngine] = useState(() => new AudioEngine());
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const [isInitialized, setIsInitialized] = useState(false);

  const initializeAudio = useCallback(async () => {
    if (!isInitialized) {
      await audioEngine.initialize();
      setIsInitialized(true);
    }
  }, [audioEngine, isInitialized]);

  useEffect(() => {
    initializeAudio();
  }, [initializeAudio]);

  const playNote = useCallback(async (note: typeof NOTES[0]) => {
    await initializeAudio();
    audioEngine.playNote(note.frequency);
    setActiveNotes(prev => new Set(prev).add(note.name));
  }, [audioEngine, initializeAudio]);

  const stopNote = useCallback((note: typeof NOTES[0]) => {
    audioEngine.stopNote(note.frequency);
    setActiveNotes(prev => {
      const newSet = new Set(prev);
      newSet.delete(note.name);
      return newSet;
    });
  }, [audioEngine]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const note = NOTES.find(n => n.key === event.key.toLowerCase());
    if (note && !activeNotes.has(note.name)) {
      event.preventDefault();
      playNote(note);
    }
  }, [activeNotes, playNote]);

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    const note = NOTES.find(n => n.key === event.key.toLowerCase());
    if (note) {
      event.preventDefault();
      stopNote(note);
    }
  }, [stopNote]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const whiteKeys = NOTES.filter(note => note.type === 'white');
  const blackKeys = NOTES.filter(note => note.type === 'black');

  return (
    <div className="piano-container">
      <div className="piano">
        <div className="white-keys">
          {whiteKeys.map(note => (
            <PianoKey
              key={note.name}
              note={note}
              isActive={activeNotes.has(note.name)}
              onMouseDown={playNote}
              onMouseUp={stopNote}
              onTouchStart={playNote}
              onTouchEnd={stopNote}
            />
          ))}
        </div>
        <div className="black-keys">
          {blackKeys.map(note => (
            <PianoKey
              key={note.name}
              note={note}
              isActive={activeNotes.has(note.name)}
              onMouseDown={playNote}
              onMouseUp={stopNote}
              onTouchStart={playNote}
              onTouchEnd={stopNote}
            />
          ))}
        </div>
      </div>
      {!isInitialized && (
        <div className="audio-init-prompt">
          点击任意琴键开始音频
        </div>
      )}
    </div>
  );
};

export default Piano;