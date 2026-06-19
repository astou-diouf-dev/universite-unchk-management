import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteService } from './note-service';

describe('NoteService', () => {
  let component: NoteService;
  let fixture: ComponentFixture<NoteService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteService],
    }).compileComponents();

    fixture = TestBed.createComponent(NoteService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
