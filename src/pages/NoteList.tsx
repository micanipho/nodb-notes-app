import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Note } from '../types/note';
import { loadNotes, deleteNote } from '../services/localStorageService';
import NoteCard from '../components/NoteCard';

const NoteList: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);

  const fetchNotes = () => {
    setNotes(loadNotes());
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(id);
      fetchNotes(); // Re-fetch notes after deletion
    }
  };

  return (
    <div className="container">
      <h1>My Notes</h1>
      <Link to="/notes/new" className="button button-primary">Create New Note</Link>

      <div className="note-list-grid">
        {notes.length === 0 ? (
          <p>No notes available. Start by creating a new one!</p>
        ) : (
          notes.map(note => (
            <NoteCard key={note.id} note={note} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
};

export default NoteList;