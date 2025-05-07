import {Component, HostListener} from '@angular/core';
import {NoteToolbarComponent} from '../components/note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from '../components/note-editor/note-editor.component';
import {SidePanelComponent} from '../components/side-panel/side-panel.component';
import {NoteLocalStorageService} from '../services/note-local-storage.service';
import {ColorName, Names, Note} from '../models/note.model';
import {SettingsData} from '../models/settings.config';
import {SettingsLocalStorageService} from '../services/settings-local-storage.service';
import {NoteBackendWebdavService} from '../services/note-backend-webdav.service';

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
  config: SettingsData;
  isSidePanelOpen = false;

  constructor(public storage: NoteLocalStorageService,
              public settings: SettingsLocalStorageService,
              public remote: NoteBackendWebdavService) {
    this.note = this.storage.loadNote(Names[0]);
    this.config = this.settings.loadSettings();
    this.initRemoteServer();
  }

  toggleSidePanel() {
    this.isSidePanelOpen = !this.isSidePanelOpen;
  }

  // Listen for global clicks on the document
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    // Check if the click is outside the side-panel
    if (this.isSidePanelOpen && !target.closest('.side-panel') && !target.closest('.note-toolbar')) {
      this.isSidePanelOpen = false; // Close the side-panel
    }
  }

  onNoteSwitched($event: ColorName) {
    console.log("note switched: " + $event);
    // store current note
    this.storage.saveNote(this.note);
    console.log("note stored after switch: " + $event);

    // save to remote
    if (this.config.syncWithRemote) {
      this.remote.saveNoteWebDAV(this.note);
    }

    // get new note
    this.note = this.storage.loadNote($event);

    // check remote
    if (this.config.syncWithRemote) {
      this.remote.loadNoteWebDAV($event).then(note => {
        if (this.note.content != note.content) {
          // just append local texts to remote
          note.content = this.note.content + "\n" + note.content;
          console.log("merged local and remote texts");
        }
        this.note = note;
      });
    }
  }

  private saveNoteTimer: any = null;

  onNoteChange($event: ColorName) {
    if (this.saveNoteTimer) {
      clearTimeout(this.saveNoteTimer);
    }

    this.saveNoteTimer = setTimeout(() => {
      this.storage.saveNote(this.note);
      console.log('Note saved after debounce.');
    }, 2000);
  }

  onSettingsChanged($event: SettingsData) {
    console.log('Settings changed:', $event);
    this.config = $event;
    this.settings.saveSettings(this.config);
    this.initRemoteServer();
  }

  initRemoteServer() {
    if (this.config.syncWithRemote && this.config.webdav) {
      this.remote.init(this.config.webdav);
      console.log("remote sync enabled");
    }
  }
}
