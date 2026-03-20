import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getNoteById, createNote, updateNote } from '../services/localStorageService';

const NoteForm: React.FC = () => {
  const { id } = useParams<{ id?: string }>(); // 'id' will be present for editing
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});

  useEffect(() => {
    if (id) {
      const note = getNoteById(id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
      } else {
        alert('Note not found!');
        navigate('/notes');
      }
    }
  }, [id, navigate]);

  const validateForm = () => {
    const newErrors: { title?: string; content?: string } = {};
    if (!title.trim()) {
      newErrors.title = 'Note title cannot be empty.';
    } else if (title.trim().length > 100) {
      newErrors.title = 'Note title must be between 1 and 100 characters.';
    }
    if (!content.trim()) {
      newErrors.content = 'Note content cannot be empty.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    if (id) {
      // Editing existing note
      updateNote(id, { title: title.trim(), content: content.trim() });
      alert('Note updated successfully!');
    } else {
      // Creating new note
      createNote({ title: title.trim(), content: content.trim() });
      alert('Note created successfully!');
    }
    navigate('/notes'); // Redirect to notes list
  };

  return (
    <div className="container">
      <h1>{id ? 'Edit Note' : 'Create New Note'}</h1>
      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={errors.title ? 'input-error' : ''}
            maxLength={100}
          />
          {errors.title && <p className="error-message">{errors.title}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="content">Content:</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={errors.content ? 'input-error' : ''}
            rows={10}
          ></textarea>
          {errors.content && <p className="error-message">{errors.content}</p>}
        </div>
        <div className="form-actions">
          <button type="submit" className="button button-primary">
            {id ? 'Update Note' : 'Create Note'}
          </button>
          <button type="button" onClick={() => navigate('/notes')} className="button button-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;