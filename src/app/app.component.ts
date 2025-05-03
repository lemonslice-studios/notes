import {Component} from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';


@Component({
  selector: 'app-root',
  imports: [MatToolbar, MatIcon, MatIconButton],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  maxnotes = 6;
  names = ["pink", "blue", "green", "yellow", "purple", "orange"];
  title = 'sixnotes2';
  current = "pink";
  notes: Map<string, string> = new Map();

  constructor() {
    this.refreshAllNotes()
  }

  switchNote(value: string) {
    this.current = value;
    console.log(this.currentNote());
  }

  currentNote(): string {
    return this.notes.get(this.current) || "";
  }

  refreshAllNotes() {
    for (let i = 0; i <= this.maxnotes; i++) {
      this.notes.set(this.names[i], `Note ${i}`);
    }
  }

  updateNote($event: Event) {
    // let target = $event.target as HTMLInputElement;
    // this.noteContent[this.noteNumber] = target.value;
    console.log($event);
  }
}
