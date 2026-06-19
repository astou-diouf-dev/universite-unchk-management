import { TestBed } from '@angular/core/testing';

import { CompteRendu } from './compte-rendu';

describe('CompteRendu', () => {
  let service: CompteRendu;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompteRendu);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
