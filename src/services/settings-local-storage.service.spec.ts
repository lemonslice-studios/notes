import { TestBed } from '@angular/core/testing';

import { SettingsLocalStorageService } from './settings-local-storage.service';

describe('SettingsLocalStorageService', () => {
  let service: SettingsLocalStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SettingsLocalStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
