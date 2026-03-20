```typescript
/**
 * @file src/utils/validation.ts
 * @brief Provides utility functions for validating Note objects and data structures.
 */

import { Note } from '../types';

/**
 * Validates a single Note object against defined constraints.
 * Throws an error if any validation fails.
 *
 * @param {Note} note - The note object to validate.
 * @throws {Error} If the note title is empty, too long, or content is empty.
 */
export function validateNote(note: Note): void {
  if (!note.title.trim()) {
    throw new Error('Note title cannot be empty.');
  }
  if (note.title.length < 1 || note.title.length > 100) {
    throw new Error('Note title must be between 1 and 100 characters.');
  }
  if (!note.content.trim()) {
    throw new Error('Note content cannot be empty.');
  }
}

/**
 * Type guard to check if an unknown data structure is a valid array of Note objects.
 * This is crucial for ensuring data integrity when loading from localStorage.
 *
 * @param {any} data - The data to check.
 * @returns {data is Note[]} - True if the data is an array of valid Note objects, false otherwise.
 */
export function isValidNoteArray(data: any): data is Note[] {
  if (!Array.isArray(data)) {
    return false;
  }

  return data.every((item: any) => {
    // Check if each item is an object and has the required properties with correct types
    if (typeof item !== 'object' || item === null) {
      return false;
    }
    const hasRequiredProps =
      'id' in item &&
      'title' in item &&
      'content' in item &&
      'createdAt' in item &&
      'updatedAt' in item;

    if (!hasRequiredProps) {
      return false;
    }

    const hasCorrectTypes =
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.content === 'string' &&
      typeof item.createdAt === 'string' && // Assuming ISO 8601 strings
      typeof item.updatedAt === 'string';

    if (!hasCorrectTypes) {
      return false;
    }

    // Optionally, perform more stringent validation like date format or UUID format
    // For simplicity, we'll rely on the service to create valid data initially.
    // However, basic validation from validateNote can be performed here too,
    // but it might be too strict for potentially corrupted localStorage data.
    // For now, we'll trust the types and existence.
    try {
      // Re-validate basic constraints, but be careful not to throw if data is just old/malformed
      // This is a more lenient check for existing data.
      if (!item.title.trim() || item.title.length < 1 || item.title.length > 100 || !item.content.trim()) {
        return false;
      }
    } catch (e) {
      return false;
    }

    return true;
  });
}
```