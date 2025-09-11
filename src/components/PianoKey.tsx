import React from 'react';
import type { Note } from '../utils/audio';
import '../styles/PianoKey.css';

interface PianoKeyProps {
  note: Note;
  isActive: boolean;
  onMouseDown: (note: Note) => void;
  onMouseUp: (note: Note) => void;
  onTouchStart: (note: Note) => void;
  onTouchEnd: (note: Note) => void;
}

const PianoKey: React.FC<PianoKeyProps> = ({
  note,
  isActive,
  onMouseDown,
  onMouseUp,
  onTouchStart,
  onTouchEnd,
}) => {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    onMouseDown(note);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    onTouchStart(note);
  };

  return (
    <div
      className={`piano-key ${note.type} ${isActive ? 'active' : ''}`}
      onMouseDown={handleMouseDown}
      onMouseUp={() => onMouseUp(note)}
      onMouseLeave={() => onMouseUp(note)}
      onTouchStart={handleTouchStart}
      onTouchEnd={() => onTouchEnd(note)}
      data-key={note.key}
    >
      <span className="key-label">
        {note.key === 'Enter' ? '⏎' : 
         note.key === ';' ? ';' : 
         note.key === "'" ? "'" : 
         note.key === '[' ? '[' : 
         note.key === ']' ? ']' : 
         note.key === '\\' ? '\\' : 
         note.key.toUpperCase()}
      </span>
      <span className="note-name">{note.name}</span>
    </div>
  );
};

export default PianoKey;