import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { NoteServiceEntityService } from '../../services/note-service';

@Component({
  selector: 'app-note-service',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './note-service.html',
  styleUrls: ['./note-service.css']
})
export class NoteService implements OnInit {

  notes: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouvelleNote = {
    titre: '',
    dateNote: '',
    contenu: ''
  };

  constructor(
    private noteService: NoteServiceEntityService
  ) {}

  ngOnInit(): void {
    this.chargerNotes();
  }

  chargerNotes(): void {

    this.noteService
      .getNotes()
      .subscribe({
        next: (data: any[]) => {
          this.notes = data;
        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  editerNote(note: any): void {

    this.modeEdition = true;

    this.idEdition = note.id;

    this.nouvelleNote = {
      titre: note.titre,
      dateNote: note.dateNote,
      contenu: note.contenu
    };

  }

  ajouterNote(): void {

    if (this.modeEdition) {

      this.noteService
        .modifierNote(
          this.idEdition,
          this.nouvelleNote
        )
        .subscribe(() => {

          this.modeEdition = false;
          this.idEdition = 0;

          this.nouvelleNote = {
            titre: '',
            dateNote: '',
            contenu: ''
          };

          this.chargerNotes();

        });

    } else {

      this.noteService
        .ajouterNote(this.nouvelleNote)
        .subscribe(() => {

          this.nouvelleNote = {
            titre: '',
            dateNote: '',
            contenu: ''
          };

          this.chargerNotes();

        });

    }

  }

  supprimerNote(id: number): void {

    if (confirm('Supprimer cette note ?')) {

      this.noteService
        .supprimerNote(id)
        .subscribe(() => {

          this.chargerNotes();

        });

    }

  }

}