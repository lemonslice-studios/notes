import {Component, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatTabsModule} from '@angular/material/tabs';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {SettingsConfig, SettingsData} from '../../models/settings.config';

@Component({
  selector: 'app-settings-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatTabsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule
  ],
  templateUrl: './settings-dialog.component.html',
  styleUrl: './settings-dialog.component.css'
})
export class SettingsDialogComponent implements OnInit {
  webdavForm!: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<SettingsDialogComponent>,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: SettingsData
  ) {
  }

  ngOnInit(): void {
    // Initialize with default empty values
    const defaultValues = {
      remoteServer: '',
      username: '',
      password: ''
    };

    // Use data from config if available
    const webdavConfig = this.data && this.data.webdav ? this.data.webdav : defaultValues;

    this.webdavForm = this.fb.group({
      remoteServer: [webdavConfig.remoteServer || '', [Validators.required, Validators.pattern('https?://.*')]],
      username: [webdavConfig.username || '', Validators.required],
      password: [webdavConfig.password || '', Validators.required]
    });
  }

  onCancelClick(): void {
    this.dialogRef.close(false);
  }

  onOkClick(): void {
    if (this.webdavForm.valid) {
      const formData: SettingsData = {
        webdav: this.webdavForm.value as SettingsConfig
      };
      this.dialogRef.close(formData);
    }
  }

  get webdavFormData(): SettingsConfig {
    return this.webdavForm.value as SettingsConfig;
  }
}
