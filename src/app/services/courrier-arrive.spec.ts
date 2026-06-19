import { TestBed } from '@angular/core/testing';

import { CourrierArrive } from './courrier-arrive';

describe('CourrierArrive', () => {
  let service: CourrierArrive;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourrierArrive);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
