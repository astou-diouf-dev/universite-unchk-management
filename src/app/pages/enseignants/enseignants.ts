import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { EnseignantService } from '../../services/enseignant';

@Component({
  selector: 'app-enseignants',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './enseignants.html',
  styleUrls: ['./enseignants.css']
})
export class Enseignants implements OnInit {

  enseignants: any[] = [];

  nouvelEnseignant = {
    matricule: '',
    nom: '',
    prenom: '',
    specialite: '',
    telephone: '',
    email: ''
  };

  enseignantSelectionne: any = null;

  constructor(
    private enseignantService: EnseignantService
  ) {}

  ngOnInit(): void {
    this.chargerEnseignants();
  }

  chargerEnseignants(): void {

    this.enseignantService
      .getEnseignants()
      .subscribe({
        next: (data: any[]) => {

          console.log('ENSEIGNANTS = ', data);

          this.enseignants = data;

        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  ajouterEnseignant(): void {

    this.enseignantService
      .ajouterEnseignant(this.nouvelEnseignant)
      .subscribe({
        next: () => {

          this.nouvelEnseignant = {
            matricule: '',
            nom: '',
            prenom: '',
            specialite: '',
            telephone: '',
            email: ''
          };

          this.chargerEnseignants();

        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  modifierEnseignant(enseignant: any): void {
    this.enseignantSelectionne = { ...enseignant };
  }

  enregistrerModification(): void {

    this.enseignantService
      .modifierEnseignant(
        this.enseignantSelectionne.id,
        this.enseignantSelectionne
      )
      .subscribe({
        next: () => {

          this.enseignantSelectionne = null;

          this.chargerEnseignants();

        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  supprimerEnseignant(id: number): void {

    if (confirm('Supprimer cet enseignant ?')) {

      this.enseignantService
        .supprimerEnseignant(id)
        .subscribe({
          next: () => {
            this.chargerEnseignants();
          },
          error: (err: any) => {
            console.error(err);
          }
        });

    }

  }

}