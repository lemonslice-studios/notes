import {Component} from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {NoteStateServiceService} from './note-state-service.service';
import {ColorName, Names} from './note.model';


@Component({
  selector: 'app-root',
  imports: [MatToolbar, MatIcon, MatIconButton],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Six Notes';

  constructor(public state: NoteStateServiceService) {
  }


  updateNote($event: Event) {
    // let target = $event.target as HTMLInputElement;
    // this.noteContent[this.noteNumber] = target.value;
    console.log($event);
  }

  protected readonly Names = Names;

  switchNote(id: ColorName) {
    this.state.setCurrent(id);
  }
}
