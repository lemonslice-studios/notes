import { TestBed } from '@angular/core/testing';

import { NoteBackendWebdavService } from './note-backend-webdav.service';

describe('NoteBackendWebdavService', () => {
  let service: NoteBackendWebdavService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NoteBackendWebdavService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
