import {Component, Inject, OnInit, ChangeDetectorRef} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';

import {SettingsData} from '../../models/settings.config';
import {NoteBackendGdriveService} from '../../services/note-backend-gdrive.service';

@Component({
  selector: 'app-settings-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButtonModule,
    MatCheckboxModule
],
  templateUrl: './settings-dialog.component.html',
  styleUrl: './settings-dialog.component.css'
})
export class SettingsDialogComponent implements OnInit {
  syncWithRemote: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<SettingsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SettingsData,
    public remote: NoteBackendGdriveService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {
    this.syncWithRemote = this.data && this.data.syncWithRemote !== undefined ? this.data.syncWithRemote : false;
  }

  onCancelClick(): void {
    this.dialogRef.close(false);
  }

  onOkClick(): void {
    const formData: SettingsData = {
      syncWithRemote: this.syncWithRemote
    };
    this.dialogRef.close(formData);
  }

  get isAuthorized(): boolean {
    return this.remote.isAuthorized();
  }

  async authorize(): Promise<void> {
    await this.remote.init();
    try {
      await this.remote.authorize();
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Authorization failed:', error);
    }
  }

  onSyncWithRemoteChange(event: any): void {
    this.syncWithRemote = event.checked;
  }
}
