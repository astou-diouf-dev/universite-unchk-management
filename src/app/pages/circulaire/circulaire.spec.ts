import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Circulaire } from './circulaire';

describe('Circulaire', () => {
  let component: Circulaire;
  let fixture: ComponentFixture<Circulaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Circulaire],
    }).compileComponents();

    fixture = TestBed.createComponent(Circulaire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
