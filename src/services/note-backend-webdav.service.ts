import {Injectable} from '@angular/core';
import {createClient, WebDAVClient} from 'webdav';
import {ColorName, Note} from '../models/note.model';
import {SettingsConfig} from '../models/settings.config';


@Injectable({
  providedIn: 'root'
})
export class NoteBackendWebdavService {

  client?: WebDAVClient;

  constructor() {
  }

  async init(config: SettingsConfig) {
    this.client = createClient(config.remoteServer, {
      username: config.username,
      password: config.password,
    });
    try {
      await this.client.putFileContents(`last_check`, new Date().toString(), {overwrite: true});
      return true;
    } catch (error) {
      console.log('Error while initializing WebDAV client:', error);
      return false;
    }
  }

  // Save or update a note
  async saveNoteWebDAV(note: Note) {
    if (!this.client) {
      console.log('WebDAV client not initialized.');
      return;
    }
    await this.client.putFileContents(`${note.id}.txt`, note.content, {overwrite: true});
    console.log('Note stored remotely:', note.id
    );
  }


  // Retrieve a note
  async loadNoteWebDAV(id: ColorName): Promise<Note> {
    if (!this.client) {
      console.log('WebDAV client not initialized.');
      return {} as Note;
    }
    const content = await this.client.getFileContents(`${id}.txt`, {format: 'text'});
    console.log('Note content:', content.toString());
    return {
      id: id,
      content: content.toString()
    };
  }
}
