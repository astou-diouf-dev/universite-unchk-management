import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { PartenaireService } from '../../services/partenaire';

@Component({
  selector: 'app-partenaires',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './partenaires.html',
  styleUrls: ['./partenaires.css']
})
export class Partenaires implements OnInit {

  partenaires: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouveauPartenaire = {
    nom: '',
    domaine: '',
    telephone: '',
    email: '',
    contactPrincipal: ''
  };

  constructor(
    private partenaireService: PartenaireService
  ) {}

  ngOnInit(): void {
    this.chargerPartenaires();
  }

  chargerPartenaires(): void {

    this.partenaireService
      .getPartenaires()
      .subscribe({
        next: (data: any[]) => {
          this.partenaires = data;
        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  editerPartenaire(partenaire: any): void {

    this.modeEdition = true;

    this.idEdition = partenaire.id;

    this.nouveauPartenaire = {
      nom: partenaire.nom,
      domaine: partenaire.domaine,
      telephone: partenaire.telephone,
      email: partenaire.email,
      contactPrincipal: partenaire.contactPrincipal
    };

  }

  ajouterPartenaire(): void {

    if (this.modeEdition) {

      this.partenaireService
        .modifierPartenaire(
          this.idEdition,
          this.nouveauPartenaire
        )
        .subscribe(() => {

          this.modeEdition = false;
          this.idEdition = 0;

          this.nouveauPartenaire = {
            nom: '',
            domaine: '',
            telephone: '',
            email: '',
            contactPrincipal: ''
          };

          this.chargerPartenaires();

        });

    } else {

      this.partenaireService
        .ajouterPartenaire(this.nouveauPartenaire)
        .subscribe(() => {

          this.nouveauPartenaire = {
            nom: '',
            domaine: '',
            telephone: '',
            email: '',
            contactPrincipal: ''
          };

          this.chargerPartenaires();

        });

    }

  }

  supprimerPartenaire(id: number): void {

    if (confirm('Supprimer ce partenaire ?')) {

      this.partenaireService
        .supprimerPartenaire(id)
        .subscribe(() => {

          this.chargerPartenaires();

        });

    }

  }

}