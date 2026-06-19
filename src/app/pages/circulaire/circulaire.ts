import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { CirculaireService } from '../../services/circulaire';

@Component({
  selector: 'app-circulaire',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './circulaire.html',
  styleUrls: ['./circulaire.css']
})
export class Circulaire implements OnInit {

  circulaires: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouvelleCirculaire = {
    reference: '',
    objet: '',
    datePublication: '',
    contenu: ''
  };

  constructor(
    private circulaireService: CirculaireService
  ) {}

  ngOnInit(): void {
    this.chargerCirculaires();
  }

  chargerCirculaires(): void {

    this.circulaireService
      .getCirculaires()
      .subscribe({
        next: (data: any[]) => {
          this.circulaires = data;
        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  editerCirculaire(circulaire: any): void {

    this.modeEdition = true;

    this.idEdition = circulaire.id;

    this.nouvelleCirculaire = {
      reference: circulaire.reference,
      objet: circulaire.objet,
      datePublication: circulaire.datePublication,
      contenu: circulaire.contenu
    };

  }

  ajouterCirculaire(): void {

    if (this.modeEdition) {

      this.circulaireService
        .modifierCirculaire(
          this.idEdition,
          this.nouvelleCirculaire
        )
        .subscribe(() => {

          this.modeEdition = false;
          this.idEdition = 0;

          this.nouvelleCirculaire = {
            reference: '',
            objet: '',
            datePublication: '',
            contenu: ''
          };

          this.chargerCirculaires();

        });

    } else {

      this.circulaireService
        .ajouterCirculaire(this.nouvelleCirculaire)
        .subscribe(() => {

          this.nouvelleCirculaire = {
            reference: '',
            objet: '',
            datePublication: '',
            contenu: ''
          };

          this.chargerCirculaires();

        });

    }

  }

  supprimerCirculaire(id: number): void {

    if (confirm('Supprimer cette circulaire ?')) {

      this.circulaireService
        .supprimerCirculaire(id)
        .subscribe(() => {

          this.chargerCirculaires();

        });

    }

  }

}