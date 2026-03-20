import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import NoteList from './pages/NoteList';
import NoteForm from './pages/NoteForm';
import './index.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Navigate to="/notes" replace />} />
          <Route path="/notes" element={<NoteList />} />
          <Route path="/notes/new" element={<NoteForm />} />
          <Route path="/notes/:id/edit" element={<NoteForm />} />
          <Route path="*" element={<Navigate to="/notes" replace />} /> {/* Fallback for unknown routes */}
        </Routes>
      </div>
    </Router>
  );
};

export default App;