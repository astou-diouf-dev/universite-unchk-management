import { TestBed } from '@angular/core/testing';

import { CourrierDepart } from './courrier-depart';

describe('CourrierDepart', () => {
  let service: CourrierDepart;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourrierDepart);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
