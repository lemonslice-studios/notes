import {Component} from '@angular/core';
import {NoteToolbarComponent} from '../components/note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from '../components/note-editor/note-editor.component';
import {ColorName, Names, Note} from '../models/note.model';
import {NoteStateServiceService} from '../services/note-state-service.service';
import {NoteLocalStorageService} from '../services/note-local-storage.service';


@Component({
  selector: 'app-root',
  imports: [
    NoteToolbarComponent,
    NoteEditorComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Six Notes';

  note: Note;

  constructor(public state: NoteStateServiceService,
              public storage: NoteLocalStorageService) {
    this.reloadAllNotes();
    this.note = state.getNoteByColor(ColorName.Pink);
  }

  reloadAllNotes() {
    for (const name of Names) {
      this.state.setNote(this.storage.loadNote(name));
    }
  }

  onNoteSwitched($event: ColorName) {
    console.log("note switched: " + $event);
    // store current note
    this.storage.saveNote(this.note);

    // get new note
    this.note = this.state.getNoteByColor($event);
  }

  private saveNoteTimer: any = null; // Store the reference to the active timer

  onNoteChange($event: ColorName) {
    // Clear any existing timer before setting a new one
    if (this.saveNoteTimer) {
      clearTimeout(this.saveNoteTimer);
    }

    // Set a new timer to delay the save
    this.saveNoteTimer = setTimeout(() => {
      this.storage.saveNote(this.note);
      console.log("Note saved after debounce.");
    }, 2000); // 2 seconds delay
  }

}
