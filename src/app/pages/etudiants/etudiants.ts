import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { EtudiantService } from '../../services/etudiant';

@Component({
  selector: 'app-etudiants',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  Sidebar
],
  templateUrl: './etudiants.html',
  styleUrls: ['./etudiants.css']
})
export class Etudiants implements OnInit {

  etudiants: any[] = [];

  nouvelEtudiant = {
    ine: '',
    nom: '',
    prenom: '',
    dateNaissance: '',
    promo: '',
    anneeDebut: null,
    anneeSortie: null
  };

  etudiantSelectionne: any = null;

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.chargerEtudiants();
  }

  chargerEtudiants(): void {

    this.etudiantService.getEtudiants().subscribe({
      next: (data: any[]) => {
        this.etudiants = data;
      },
      error: (err: any) => {
        console.error(err);
      }
    });

  }

  ajouterEtudiant(): void {

    this.etudiantService.ajouterEtudiant(this.nouvelEtudiant)
      .subscribe({
        next: () => {

          this.nouvelEtudiant = {
            ine: '',
            nom: '',
            prenom: '',
            dateNaissance: '',
            promo: '',
            anneeDebut: null,
            anneeSortie: null
          };

          this.chargerEtudiants();

        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  modifierEtudiant(etudiant: any): void {
    this.etudiantSelectionne = { ...etudiant };
  }

  enregistrerModification(): void {

    this.etudiantService
      .modifierEtudiant(
        this.etudiantSelectionne.id,
        this.etudiantSelectionne
      )
      .subscribe({
        next: () => {

          this.etudiantSelectionne = null;

          this.chargerEtudiants();

        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  supprimerEtudiant(id: number): void {

    if (confirm('Supprimer cet étudiant ?')) {

      this.etudiantService.supprimerEtudiant(id)
        .subscribe({
          next: () => {
            this.chargerEtudiants();
          },
          error: (err: any) => {
            console.error(err);
          }
        });

    }

  }

}