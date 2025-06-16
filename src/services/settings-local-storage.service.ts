import { Injectable } from '@angular/core';
import { SettingsData } from '../models/settings.config';

@Injectable({
  providedIn: 'root'
})
export class SettingsLocalStorageService {

  constructor() {
  }

  saveSettings(settings: SettingsData) {
    localStorage.setItem('settings', JSON.stringify(settings));
  }

  loadSettings(): SettingsData {
    const settings = localStorage.getItem('settings');
    return settings ? JSON.parse(settings) : {
      syncWithRemote: false,
      webdav: { remoteServer: '', username: '', password: '' }
    };
  }
}
