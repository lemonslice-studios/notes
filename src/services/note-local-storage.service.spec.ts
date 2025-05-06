import { TestBed } from '@angular/core/testing';

import { NoteLocalStorageService } from './note-local-storage.service';

describe('NoteLocalStorageService', () => {
  let service: NoteLocalStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NoteLocalStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
