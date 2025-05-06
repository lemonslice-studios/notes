import {Injectable} from '@angular/core';
import {ColorName, Names, Note} from '../models/note.model';

@Injectable({
  providedIn: 'root'
})
export class NoteStateServiceService {
  private notes = new Map<ColorName, Note>();

  constructor() {
    this.LoadInitialData();
  }

  private LoadInitialData() {
    for (const name of Names) {
      this.newNote(name, `Demo Note ${name}`);
    }
  }

  private newNote(id: ColorName, content?: string) {
    this.notes.set(id,
      ({
        id: id,
        content: content || '',
      }));
  }

  setNote(note: Note) {
    this.notes.set(note.id, note);
  }

  getNoteByColor(id: ColorName): Note {
    return <Note>this.notes.get(id);
  }
}
