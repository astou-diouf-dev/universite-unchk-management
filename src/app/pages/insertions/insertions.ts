import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { InsertionService } from '../../services/insertion';

@Component({
  selector: 'app-insertions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './insertions.html',
  styleUrls: ['./insertions.css']
})
export class Insertions implements OnInit {

  insertions: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouvelleInsertion = {
    etudiant: '',
    entreprise: '',
    poste: '',
    dateInsertion: '',
    typeContrat: ''
  };

  constructor(
    private insertionService: InsertionService
  ) {}

  ngOnInit(): void {
    this.chargerInsertions();
  }

  chargerInsertions(): void {

    this.insertionService
      .getInsertions()
      .subscribe({
        next: (data: any[]) => {

          console.log('INSERTIONS =', data);

          this.insertions = data;

        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  editerInsertion(insertion: any): void {

    this.modeEdition = true;

    this.idEdition = insertion.id;

    this.nouvelleInsertion = {
      etudiant: insertion.etudiant,
      entreprise: insertion.entreprise,
      poste: insertion.poste,
      dateInsertion: insertion.dateInsertion,
      typeContrat: insertion.typeContrat
    };

  }

  ajouterInsertion(): void {

    if (this.modeEdition) {

      this.insertionService
        .modifierInsertion(
          this.idEdition,
          this.nouvelleInsertion
        )
        .subscribe(() => {

          this.modeEdition = false;
          this.idEdition = 0;

          this.nouvelleInsertion = {
            etudiant: '',
            entreprise: '',
            poste: '',
            dateInsertion: '',
            typeContrat: ''
          };

          this.chargerInsertions();

        });

    } else {

      this.insertionService
        .ajouterInsertion(this.nouvelleInsertion)
        .subscribe(() => {

          this.nouvelleInsertion = {
            etudiant: '',
            entreprise: '',
            poste: '',
            dateInsertion: '',
            typeContrat: ''
          };

          this.chargerInsertions();

        });

    }

  }

  supprimerInsertion(id: number): void {

    if (confirm('Supprimer cette insertion ?')) {

      this.insertionService
        .supprimerInsertion(id)
        .subscribe(() => {

          this.chargerInsertions();

        });

    }

  }

}