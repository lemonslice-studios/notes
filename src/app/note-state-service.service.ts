import {Injectable} from '@angular/core';
import {ColorName, Names, Note} from './note.model';

@Injectable({
  providedIn: 'root'
})
export class NoteStateServiceService {
  private current = Names[0];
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

  updateNote(note: Partial<Note> & { id: string }) {
    this.notes.set(note.id, {
        ...this.getCurrentNote(),
        ...note
      }
    );
  }

  setCurrent(id: ColorName) {
    this.current = id;
  }

  getCurrent(): ColorName {
    return this.current;
  }

  isCurrent(id: ColorName): boolean {
    return this.current === id;
  }

  getCurrentNote(): Note {
    return this.getNote(this.current);
  }

  getNote(id: ColorName): Note {
    return <Note>this.notes.get(id);
  }
}
