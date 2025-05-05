import {Component, model, output} from '@angular/core';
import {ColorName, Names, Note} from '../../models/note.model';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-note-toolbar',
  imports: [
    MatToolbar,
    MatIcon,
    MatIconButton
  ],
  templateUrl: './note-toolbar.component.html',
  styleUrl: './note-toolbar.component.css'
})
export class NoteToolbarComponent {
  noteSwitched = output<ColorName>();
  note = model.required<Note>();

  constructor() {
  }

  protected readonly Names = Names;

  switchNote(id: ColorName) {
    this.noteSwitched.emit(id);
  }
}
