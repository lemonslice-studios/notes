import {Component, viewChild} from '@angular/core';
import {NoteToolbarComponent} from '../components/note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from '../components/note-editor/note-editor.component';
import {ColorName, Note} from '../models/note.model';
import {NoteStateServiceService} from '../services/note-state-service.service';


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
  noteEditor = viewChild.required(NoteEditorComponent);

  constructor(public state: NoteStateServiceService) {
    this.note = state.getNoteByColor(ColorName.Pink);
  }

  onNoteSwitched($event: ColorName) {
    console.log("note switched: " + $event);
    this.note = this.state.getNoteByColor($event);
  }

  onNoteChange($event: ColorName) {
    console.log("note changed: " + $event);
  }

}
