import {Component, HostListener, inject, ChangeDetectionStrategy} from '@angular/core';
import {NoteToolbarComponent} from '../components/note-toolbar/note-toolbar.component';
import {NoteEditorComponent} from '../components/note-editor/note-editor.component';
import {SidePanelComponent} from '../components/side-panel/side-panel.component';
import {NoteLocalStorageService} from '../services/note-local-storage.service';
import {ColorName, Names, Note} from '../models/note.model';
import {SettingsData} from '../models/settings.config';
import {SettingsLocalStorageService} from '../services/settings-local-storage.service';
import {NoteBackendGdriveService} from '../services/note-backend-gdrive.service';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  imports: [
    NoteToolbarComponent,
    NoteEditorComponent,
    SidePanelComponent
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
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
              public remote: NoteBackendGdriveService) {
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

    // Clear active timers for the previous note to avoid redundant overwrites
    if (this.saveNoteTimer) {
      clearTimeout(this.saveNoteTimer);
      this.saveNoteTimer = null;
    }
    if (this.syncNoteTimer) {
      clearTimeout(this.syncNoteTimer);
      this.syncNoteTimer = null;
    }

    // store current note
    this.storage.saveNote(this.note);
    console.log("note stored after switch: " + $event);

    // save to remote
    if (this.config.syncWithRemote) {
      try {
        this.remote.saveNoteGDrive(this.note);
      } catch (e) {
        this.handleRemoteError()
      }
    }

    // get new note
    this.note = this.storage.loadNote($event);

    // check remote
    this.loadAndSyncNote($event);
  }


  private loadAndSyncNote(noteId: ColorName) {
    if (this.config.syncWithRemote) {
      this.remote.loadNoteGDrive(noteId).then(remoteNote => {
        // Prevent race condition: verify if the user is still viewing this note
        if (this.note.id !== noteId) {
          console.log(`Sync response for ${noteId} discarded because user switched to ${this.note.id}`);
          return;
        }

        const localContent = this.note.content;
        const remoteContent = remoteNote.content;

        if (localContent === remoteContent) {
          console.log("Local and remote are in sync.");
          return;
        }

        // Case 1: Remote is empty, local has content -> push local to remote
        if (!remoteContent && localContent) {
          console.log("Remote is empty, uploading local content.");
          this.remote.saveNoteGDrive(this.note);
          return;
        }

        // Case 2: Local is empty, remote has content -> pull remote to local
        if (!localContent && remoteContent) {
          console.log("Local is empty, pulling remote content.");
          this.note = remoteNote;
          this.storage.saveNote(this.note);
          return;
        }

        // Case 3: Both have content, local includes remote -> push local to remote
        if (localContent.includes(remoteContent)) {
          console.log("Local includes remote. Uploading local content.");
          this.remote.saveNoteGDrive(this.note);
          return;
        }

        // Case 4: Both have content, remote includes local -> pull remote to local
        if (remoteContent.includes(localContent)) {
          console.log("Remote includes local. Pulling remote content.");
          this.note = remoteNote;
          this.storage.saveNote(this.note);
          return;
        }

        // Case 5: Conflict (neither includes the other) -> merge
        console.log("Conflict detected: merging local and remote.");
        this.note.content = remoteContent + "\n--merged-local-content--\n" + localContent;
        this.storage.saveNote(this.note);
        this.remote.saveNoteGDrive(this.note);
      }, error => {
        if (this.note.id === noteId) {
          this.handleRemoteError();
        }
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
        this.remote.saveNoteGDrive(this.note);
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
    if (this.config.syncWithRemote) {
      const success = await this.remote.init();
      if (!success) {
        const snackRef = this.snackBar.open('Google Drive authorization required.', 'Authorize', { duration: 5000 });
        snackRef.onAction().subscribe(() => {
          this.authorizeGDrive();
        });
        return;
      }
      this.snackBar.open('Remote Server connected.', undefined, {duration: 1000});
      console.log("remote sync enabled");
      this.loadAndSyncNote(this.note.id);
    }
  }

  async authorizeGDrive() {
    try {
      await this.remote.authorize();
      this.snackBar.open('Google Drive authorized successfully.', undefined, {duration: 2000});
      this.loadAndSyncNote(this.note.id);
    } catch (error) {
      this.snackBar.open('Failed to authorize Google Drive.', 'OK');
    }
  }

  private handleRemoteError() {
    this.snackBar.open('Problem with Remote Server. Sync disabled.', 'OK', {});
    this.config.syncWithRemote = false;
    this.onSettingsChanged(this.config);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
      event.preventDefault();
      this.triggerManualSave();
    }
  }

  triggerManualSave() {
    console.log("Manual save triggered via Ctrl+S");
    
    if (this.saveNoteTimer) {
      clearTimeout(this.saveNoteTimer);
      this.saveNoteTimer = null;
    }
    if (this.syncNoteTimer) {
      clearTimeout(this.syncNoteTimer);
      this.syncNoteTimer = null;
    }

    this.storage.saveNote(this.note);
    
    if (this.config.syncWithRemote) {
      this.snackBar.open('Saving and syncing with Google Drive...', undefined, { duration: 1000 });
      this.remote.saveNoteGDrive(this.note).then(() => {
        this.snackBar.open('Note synchronized successfully.', undefined, { duration: 1500 });
      }).catch(err => {
        console.error('Manual sync failed:', err);
        this.snackBar.open('Sync failed. Please check connection.', 'OK');
      });
    } else {
      this.snackBar.open('Note saved locally.', undefined, { duration: 1500 });
    }
  }
}
