import React from 'react';
import { Link } from 'react-router-dom';
import { Note } from '../types/note';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  return (
    <div className="note-card">
      <h3>
        <Link to={`/notes/${note.id}/edit`}>{note.title}</Link>
      </h3>
      <p className="note-card-content">{note.content.substring(0, 100)}{note.content.length > 100 ? '...' : ''}</p>
      <div className="note-card-meta">
        <small>Created: {new Date(note.createdAt).toLocaleString()}</small>
        <small>Updated: {new Date(note.updatedAt).toLocaleString()}</small>
      </div>
      <div className="note-card-actions">
        <Link to={`/notes/${note.id}/edit`} className="button button-edit">Edit</Link>
        <button onClick={() => onDelete(note.id)} className="button button-delete">Delete</button>
      </div>
    </div>
  );
};

export default NoteCard;