import {Component, model, output, ChangeDetectionStrategy} from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './note-toolbar.component.css'
})
export class NoteToolbarComponent {
  noteSwitched = output<ColorName>();
  menuClicked = output<void>();
  note = model.required<Note>();

  constructor() {
  }

  onMenuClick() {
    this.menuClicked.emit();
  }

  protected readonly Names = Names;

  switchNote(id: ColorName) {
    this.noteSwitched.emit(id);
    this.setNoteColorTheme(id);
  }

  setNoteColorTheme(color: ColorName) {
    const rootElement = document.documentElement;
    const noteColor = getComputedStyle(rootElement).getPropertyValue(`--${color}-light`).trim();

    // Find the meta theme-color tag
    let themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeMeta) {
      // Create it if it doesn't exist
      themeMeta = document.createElement('meta');
      themeMeta.setAttribute('name', 'theme-color');
      document.head.appendChild(themeMeta);
    }
    // Set the content of the theme-color tag
    themeMeta.setAttribute('content', noteColor);
  }
}
