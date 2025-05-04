import {Component, ElementRef, model, viewChild} from '@angular/core';
import {Note} from '../note.model';

@Component({
  selector: 'app-note-editor',
  imports: [],
  templateUrl: './note-editor.component.html',
  styleUrl: './note-editor.component.css'
})
export class NoteEditorComponent {
  note = model.required<Note>()

  noteEditor = viewChild.required<ElementRef<HTMLTextAreaElement>>('noteEditor');

  constructor() {
  }


  updateNoteContent($event: Event) {
    // console.log("noteEditor: " + this.noteEditor().nativeElement.value)
    // console.log("updateNoteContent:  " + JSON.stringify($event));
  }
}
