import { TestBed } from '@angular/core/testing';

import { NoteStateServiceService } from './note-state-service.service';

describe('NoteStateServiceService', () => {
  let service: NoteStateServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NoteStateServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
