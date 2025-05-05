import {Component, ElementRef, input, output, viewChild} from '@angular/core';
import {ColorName, Note} from '../../models/note.model';

@Component({
  selector: 'app-note-editor',
  imports: [],
  templateUrl: './note-editor.component.html',
  styleUrl: './note-editor.component.css'
})
export class NoteEditorComponent {
  note = input.required<Note>();
  noteChanged = output<ColorName>();

  noteEditorElement = viewChild.required<ElementRef<HTMLTextAreaElement>>('noteEditor');

  constructor() {
  }

  updateContent($event: Event) {
    if (this.note) {
      this.note().content = this.noteEditorElement().nativeElement.value;
      this.noteChanged.emit(this.note().id)
    }
  }


}
