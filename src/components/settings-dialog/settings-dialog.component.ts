import {Component, OnInit} from '@angular/core';
import {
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

export interface WebdavConfig {
  remoteServer: string;
  username: string;
  password: string;
}

export interface SettingsData {
  webdav: WebdavConfig;
}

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
    private fb: FormBuilder
  ) {
  }

  ngOnInit(): void {
    this.webdavForm = this.fb.group({
      remoteServer: ['', [Validators.required, Validators.pattern('https?://.*')]],
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onCancelClick(): void {
    this.dialogRef.close(false);
  }

  onOkClick(): void {
    if (this.webdavForm.valid) {
      const formData: SettingsData = {
        webdav: this.webdavForm.value as WebdavConfig
      };
      this.dialogRef.close(formData);
    }
  }

  get webdavFormData(): WebdavConfig {
    return this.webdavForm.value as WebdavConfig;
  }
}
