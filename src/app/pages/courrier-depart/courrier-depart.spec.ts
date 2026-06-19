import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourrierDepart } from './courrier-depart';

describe('CourrierDepart', () => {
  let component: CourrierDepart;
  let fixture: ComponentFixture<CourrierDepart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourrierDepart],
    }).compileComponents();

    fixture = TestBed.createComponent(CourrierDepart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
