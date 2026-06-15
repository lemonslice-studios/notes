import {Injectable, NgZone} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import {ColorName, Note} from '../models/note.model';
import {GOOGLE_CLIENT_ID} from '../config/gdrive.config';

declare var google: any;

@Injectable({
  providedIn: 'root'
})
export class NoteBackendGdriveService {
  private accessToken?: string;
  private tokenExpiry?: number;
  private tokenClient?: any;
  private clientId = GOOGLE_CLIENT_ID;
  private fileIdMap = new Map<ColorName, string>();
  private folderId?: string;

  constructor(private http: HttpClient, private zone: NgZone) {}

  async init(): Promise<boolean> {
    if (this.tokenClient) {
      return this.isAuthorized();
    }

    // Check if google accounts client is available
    if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
      console.error('Google Identity Services SDK not loaded.');
      return false;
    }

    try {
      this.tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: this.clientId,
        scope: 'https://www.googleapis.com/auth/drive.file',
        callback: (tokenResponse: any) => {
          this.zone.run(() => {
            if (tokenResponse && tokenResponse.access_token) {
              this.accessToken = tokenResponse.access_token;
              this.tokenExpiry = Date.now() + (tokenResponse.expires_in * 1000);
              console.log('Google Drive authorized successfully.');
              this.onAuthSuccess();
            } else if (tokenResponse && tokenResponse.error) {
              console.warn('Google Drive authorization error:', tokenResponse.error);
              this.onAuthError(tokenResponse.error);
            }
          });
        }
      });
      
      // Try silent token retrieval
      try {
        await this.ensureAuthorizedSilent();
        return true;
      } catch (e) {
        console.log('Silent authentication not available yet:', e);
        return false;
      }
    } catch (e) {
      console.error('Error initializing Google token client:', e);
      return false;
    }
  }

  private authSuccessResolver?: () => void;
  private authErrorRejecter?: (reason: any) => void;
  
  async authorize(): Promise<void> {
    if (!this.tokenClient) {
      throw new Error('Google Drive service not initialized.');
    }
    
    return new Promise((resolve, reject) => {
      this.authSuccessResolver = resolve;
      this.authErrorRejecter = reject;
      // Triggers the standard Google pop-up consent flow
      this.tokenClient.requestAccessToken({ prompt: 'select_account' });
    });
  }

  private onAuthSuccess() {
    if (this.authSuccessResolver) {
      this.authSuccessResolver();
      this.authSuccessResolver = undefined;
      this.authErrorRejecter = undefined;
    }
  }

  private onAuthError(error: any) {
    if (this.authErrorRejecter) {
      this.authErrorRejecter(error);
      this.authSuccessResolver = undefined;
      this.authErrorRejecter = undefined;
    }
  }

  isAuthorized(): boolean {
    return !!this.accessToken && !!this.tokenExpiry && Date.now() < this.tokenExpiry;
  }

  // Helper to ensure authorization is valid before API requests, trying silent refresh
  private async ensureAuthorizedSilent(): Promise<void> {
    if (this.isAuthorized()) {
      return;
    }
    
    if (this.tokenClient) {
      return new Promise((resolve, reject) => {
        this.authSuccessResolver = resolve;
        this.authErrorRejecter = reject;
        try {
          // silent request
          this.tokenClient.requestAccessToken({ prompt: '' });
        } catch (e) {
          reject(new Error('Silent authorization failed'));
        }
      });
    } else {
      throw new Error('Not authorized and token client is not initialized.');
    }
  }

  private async getHeaders(): Promise<HttpHeaders> {
    await this.ensureAuthorizedSilent();
    return new HttpHeaders({
      Authorization: `Bearer ${this.accessToken}`
    });
  }

  private async getOrCreateFolderId(): Promise<string> {
    if (this.folderId) {
      return this.folderId;
    }

    const headers = await this.getHeaders();
    
    // 1. Search for existing folder
    const searchUrl = `https://www.googleapis.com/drive/v3/files?q=name='SixNotes' and mimeType='application/vnd.google-apps.folder' and trashed=false&fields=files(id)`;
    const searchRes = await firstValueFrom(this.http.get<any>(searchUrl, { headers }));
    
    if (searchRes && searchRes.files && searchRes.files.length > 0) {
      this.folderId = searchRes.files[0].id;
      return this.folderId!;
    }

    // 2. Create the folder if it doesn't exist
    const createHeaders = headers.set('Content-Type', 'application/json');
    const folderMetadata = {
      name: 'SixNotes',
      mimeType: 'application/vnd.google-apps.folder'
    };
    const folderRes = await firstValueFrom(
      this.http.post<any>('https://www.googleapis.com/drive/v3/files', folderMetadata, { headers: createHeaders })
    );
    this.folderId = folderRes.id;
    return this.folderId!;
  }

  private async getFileId(id: ColorName): Promise<string | null> {
    if (this.fileIdMap.has(id)) {
      return this.fileIdMap.get(id) || null;
    }
    
    const folderId = await this.getOrCreateFolderId();
    const headers = await this.getHeaders();
    const url = `https://www.googleapis.com/drive/v3/files?q=name='${id}.txt' and '${folderId}' in parents and trashed=false&fields=files(id)`;
    const response = await firstValueFrom(this.http.get<any>(url, { headers }));
    if (response && response.files && response.files.length > 0) {
      const fileId = response.files[0].id;
      this.fileIdMap.set(id, fileId);
      return fileId;
    }
    return null;
  }

  async saveNoteGDrive(note: Note): Promise<void> {
    try {
      let fileId = await this.getFileId(note.id);
      const headers = await this.getHeaders();
      
      if (fileId) {
        // Update existing file content
        const updateHeaders = headers.set('Content-Type', 'text/plain');
        await firstValueFrom(
          this.http.patch(
            `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`,
            note.content,
            { headers: updateHeaders, responseType: 'text' }
          )
        );
        console.log(`Note ${note.id} updated on GDrive.`);
      } else {
        // Create new file
        const folderId = await this.getOrCreateFolderId();
        const metadata = { 
          name: `${note.id}.txt`, 
          mimeType: 'text/plain',
          parents: [folderId]
        };
        const createHeaders = headers.set('Content-Type', 'application/json');
        const file = await firstValueFrom(
          this.http.post<any>(
            'https://www.googleapis.com/drive/v3/files',
            metadata,
            { headers: createHeaders }
          )
        );
        fileId = file.id;
        if (fileId) {
          this.fileIdMap.set(note.id, fileId);
        }
        
        // Upload content
        const uploadHeaders = headers.set('Content-Type', 'text/plain');
        await firstValueFrom(
          this.http.patch(
            `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`,
            note.content,
            { headers: uploadHeaders, responseType: 'text' }
          )
        );
        console.log(`Note ${note.id} created and uploaded to GDrive.`);
      }
    } catch (error) {
      console.error(`Error saving note ${note.id} to GDrive:`, error);
      throw error;
    }
  }

  async loadNoteGDrive(id: ColorName): Promise<Note> {
    try {
      const fileId = await this.getFileId(id);
      if (!fileId) {
        // File doesn't exist on remote, return empty content so it will be created upon first save
        return { id, content: '' };
      }
      
      const headers = await this.getHeaders();
      const content = await firstValueFrom(
        this.http.get(
          `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
          { headers, responseType: 'text' }
        )
      );
      
      return { id, content };
    } catch (error) {
      console.error(`Error loading note ${id} from GDrive:`, error);
      throw error;
    }
  }
}
