import {Component} from '@angular/core';
import {NoteToolbarComponent} from '../components/note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from '../components/note-editor/note-editor.component';
import {ColorName, Names, Note} from '../models/note.model';
import {NoteLocalStorageService} from '../services/note-local-storage.service';
import {SidePanelComponent} from '../components/side-panel/side-panel.component';


@Component({
  selector: 'app-root',
  imports: [
    NoteToolbarComponent,
    NoteEditorComponent,
    SidePanelComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  note: Note;
  isSidePanelOpen = false;

  constructor(public storage: NoteLocalStorageService) {
    this.note = this.storage.loadNote(Names[0]);
  }

  toggleSidePanel() {
    this.isSidePanelOpen = !this.isSidePanelOpen;
  }

  onNoteSwitched($event: ColorName) {
    console.log("note switched: " + $event);
    // store current note
    this.storage.saveNote(this.note);

    // get new note
    this.note = this.storage.loadNote($event);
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
