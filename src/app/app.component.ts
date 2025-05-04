import {Component} from '@angular/core';
import {NoteToolbarComponent} from './note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from './note-editor/note-editor.component';
import {ColorName, Names, Note} from './note.model';
import {NoteStateServiceService} from './note-state-service.service';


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
  currentNote: Note;

  constructor(public state: NoteStateServiceService) {
    this.currentNote = this.state.getNoteByColor(Names[0])
  }

  onNoteSwitched($event: ColorName) {
    console.log("onNoteSwitched:  " + $event);
    // TODO: update current note
    this.currentNote = this.state.getNoteByColor($event);
  }
}
