import {Component, HostListener, inject} from '@angular/core';
import {NoteToolbarComponent} from '../components/note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from '../components/note-editor/note-editor.component';
import {SidePanelComponent} from '../components/side-panel/side-panel.component';
import {NoteLocalStorageService} from '../services/note-local-storage.service';
import {ColorName, Names, Note} from '../models/note.model';
import {SettingsData} from '../models/settings.config';
import {SettingsLocalStorageService} from '../services/settings-local-storage.service';
import {NoteBackendWebdavService} from '../services/note-backend-webdav.service';
import {MatSnackBar} from '@angular/material/snack-bar';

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
  private snackBar = inject(MatSnackBar);
  private saveNoteTimer: any = null;
  private syncNoteTimer: any = null;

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
      try {
        this.remote.saveNoteWebDAV(this.note);
      } catch (e) {
        this.handleRemoteError()
      }
    }

    // get new note
    this.note = this.storage.loadNote($event);

    // check remote
    this.loadAndSyncNote($event);
  }


  private loadAndSyncNote($event: ColorName) {
    if (this.config.syncWithRemote) {
      this.remote.loadNoteWebDAV($event).then(note => {
        if (this.note.content.includes(note.content)) {
          console.log("local includes remote. keeping local as is.");
          return;
        }
        if (note.content.includes(this.note.content)) {
          console.log("remote includes local. keeping remote.");
          this.note = note;
          this.onNoteChange($event);
          return;
        }
        console.log("remote and local don't include each other. merging.");
        console.log("local " + this.note.content);
        console.log("remote " + note.content);
        note.content = note.content + "\n--local--\n" + this.note.content;
        console.log("merged local and remote texts");
        this.onNoteChange($event);
      }, error => {
        this.handleRemoteError();
      });
    }
  }

  onNoteChange($event: ColorName) {
    if (this.saveNoteTimer) {
      clearTimeout(this.saveNoteTimer);
    }
    if (this.syncNoteTimer) {
      clearTimeout(this.syncNoteTimer);
    }

    this.saveNoteTimer = setTimeout(() => {
      this.storage.saveNote(this.note);
      console.log('Note saved after debounce.');
    }, 2000);

    this.syncNoteTimer = setTimeout(() => {
      if (this.config.syncWithRemote) {
        this.remote.saveNoteWebDAV(this.note);
      }
    }, 10000);
  }

  onSettingsChanged($event: SettingsData) {
    console.log('Settings changed:', $event);
    this.config = $event;
    this.settings.saveSettings(this.config);
    this.initRemoteServer();
  }

  async initRemoteServer() {
    if (this.config.syncWithRemote && this.config.webdav) {

      const success = await this.remote.init(this.config.webdav);
      if (!success) {
        this.handleRemoteError();
        return;
      }
      this.snackBar.open('Remote Server connected.', undefined, {duration: 1000});
      console.log("remote sync enabled");
      this.loadAndSyncNote(this.note.id);
    }
  }

  private handleRemoteError() {
    this.snackBar.open('Problem with Remote Server. Sync disabled.', 'OK', {});
    this.config.syncWithRemote = false;
    this.onSettingsChanged(this.config);
  }
}
