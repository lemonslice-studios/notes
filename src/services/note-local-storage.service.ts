import {Injectable} from '@angular/core';
import {ColorName, Note} from '../models/note.model';

@Injectable({
  providedIn: 'root'
})
export class NoteLocalStorageService {

  constructor() {
  }

  saveNote(note: Note) {
    console.log("saving note: " + note.id);
    localStorage.setItem(note.id, note.content);
  }

  loadNote(id: ColorName): Note {
    const content = localStorage.getItem(id);
    return {
      id: id,
      content: content || '',
    };
  }

}
