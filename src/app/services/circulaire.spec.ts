import { TestBed } from '@angular/core/testing';

import { Circulaire } from './circulaire';

describe('Circulaire', () => {
  let service: Circulaire;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Circulaire);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
