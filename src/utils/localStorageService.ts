import { v4 as uuidv4 } from 'uuid';
import { Note } from '../types/note';

const LOCAL_STORAGE_KEY = 'notes_app_data';

/**
 * Loads notes from localStorage.
 * Includes parsing JSON and validating the data structure.
 * @returns An array of Note objects or an empty array if none are found or data is invalid.
 */
function loadNotes(): Note[] {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!data) {
      return [];
    }
    const parsedData: unknown = JSON.parse(data);

    // Ensure data retrieved from localStorage for notes is a valid array of Note objects.
    if (!Array.isArray(parsedData)) {
      console.warn('Data from localStorage is not an array. Initializing with empty array.');
      return [];
    }

    const notes: Note[] = [];
    for (const item of parsedData) {
      if (
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        typeof item.id === 'string' &&
        'title' in item &&
        typeof item.title === 'string' &&
        'content' in item &&
        typeof item.content === 'string' &&
        'createdAt' in item &&
        typeof item.createdAt === 'string' &&
        'updatedAt' in item &&
        typeof item.updatedAt === 'string'
      ) {
        notes.push(item as Note);
      } else {
        console.warn('Found an invalid note object in localStorage. Skipping.', item);
      }
    }
    return notes;
  } catch (error) {
    console.error('Failed to load notes from localStorage:', error);
    // If there's any error (e.g., malformed JSON), return an empty array to prevent app crash
    return [];
  }
}

/**
 * Saves the current array of notes back to localStorage.
 * @param notes The array of Note objects to save.
 */
function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Failed to save notes to localStorage:', error);
    alert('Error saving notes. Your changes might not be saved.');
  }
}

/**
 * Validates note input fields.
 * @param title The note title.
 * @param content The note content.
 */
function validateNoteInput(title: string, content: string): string | null {
  // Note title cannot be empty.
  if (!title.trim()) {
    return 'Note title cannot be empty.';
  }
  // Note title must be between 1 and 100 characters.
  if (title.length < 1 || title.length > 100) {
    return 'Note title must be between 1 and 100 characters.';
  }
  // Note content cannot be empty.
  if (!content.trim()) {
    return 'Note content cannot be empty.';
  }
  return null; // No validation errors
}

// --- CRUD Operations ---

/**
 * Retrieves all notes.
 * @returns An array of Note objects.
 */
export function getNotes(): Note[] {
  return loadNotes();
}

/**
 * Retrieves a single note by its ID.
 * @param id The ID of the note to retrieve.
 * @returns The Note object if found, otherwise undefined.
 */
export function getNoteById(id: string): Note | undefined {
  const notes = loadNotes();
  return notes.find(note => note.id === id);
}

/**
 * Creates a new note.
 * Each new note must have a unique ID.
 * @param title The title of the new note.
 * @param content The content of the new note.
 * @returns The newly created Note object.
 * @throws Error if validation fails.
 */
export function createNote(title: string, content: string): Note {
  const validationError = validateNoteInput(title, content);
  if (validationError) {
    throw new Error(validationError);
  }

  const notes = loadNotes();
  const now = new Date().toISOString();
  const newNote: Note = {
    id: uuidv4(), // Generate unique ID
    title: title.trim(),
    content: content.trim(),
    createdAt: now,
    updatedAt: now,
  };
  notes.push(newNote);
  saveNotes(notes);
  return newNote;
}

/**
 * Updates an existing note.
 * @param id The ID of the note to update.
 * @param updatedFields An object containing the fields to update (title and/or content).
 * @returns The updated Note object, or undefined if the note was not found.
 * @throws Error if validation fails for updated fields.
 */
export function updateNote(id: string, updatedFields: { title?: string; content?: string }): Note | undefined {
  const notes = loadNotes();
  const noteIndex = notes.findIndex(note => note.id === id);

  if (noteIndex === -1) {
    return undefined; // Note not found
  }

  const existingNote = notes[noteIndex];
  const newTitle = updatedFields.title !== undefined ? updatedFields.title : existingNote.title;
  const newContent = updatedFields.content !== undefined ? updatedFields.content : existingNote.content;

  const validationError = validateNoteInput(newTitle, newContent);
  if (validationError) {
    throw new Error(validationError);
  }

  const updatedNote: Note = {
    ...existingNote,
    title: newTitle.trim(),
    content: newContent.trim(),
    updatedAt: new Date().toISOString(),
  };

  notes[noteIndex] = updatedNote;
  saveNotes(notes);
  return updatedNote;
}

/**
 * Deletes a note by its ID.
 * @param id The ID of the note to delete.
 * @returns True if the note was deleted, false if not found.
 */
export function deleteNote(id: string): boolean {
  const notes = loadNotes();
  const initialLength = notes.length;
  const filteredNotes = notes.filter(note => note.id !== id);

  if (filteredNotes.length < initialLength) {
    saveNotes(filteredNotes);
    return true;
  }
  return false; // Note not found
}

/**
 * Clears all notes from localStorage. (For testing/reset purposes)
 */
export function clearAllNotes(): void {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear notes from localStorage:', error);
  }
}