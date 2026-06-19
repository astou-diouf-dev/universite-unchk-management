import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { CourrierDepartService } from '../../services/courrier-depart';

@Component({
  selector: 'app-courrier-depart',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './courrier-depart.html',
  styleUrls: ['./courrier-depart.css']
})
export class CourrierDepart implements OnInit {

  courriers: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouveauCourrier = {
    numero: '',
    objet: '',
    destinataire: '',
    dateEnvoi: '',
    statut: ''
  };

  constructor(
    private courrierService: CourrierDepartService
  ) {}

  ngOnInit(): void {
    this.chargerCourriers();
  }

  chargerCourriers(): void {

    this.courrierService
      .getCourriers()
      .subscribe({
        next: (data: any[]) => {
          this.courriers = data;
        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  editerCourrier(courrier: any): void {

    this.modeEdition = true;

    this.idEdition = courrier.id;

    this.nouveauCourrier = {
      numero: courrier.numero,
      objet: courrier.objet,
      destinataire: courrier.destinataire,
      dateEnvoi: courrier.dateEnvoi,
      statut: courrier.statut
    };

  }

  ajouterCourrier(): void {

    if (this.modeEdition) {

      this.courrierService
        .modifierCourrier(
          this.idEdition,
          this.nouveauCourrier
        )
        .subscribe(() => {

          this.modeEdition = false;
          this.idEdition = 0;

          this.nouveauCourrier = {
            numero: '',
            objet: '',
            destinataire: '',
            dateEnvoi: '',
            statut: ''
          };

          this.chargerCourriers();

        });

    } else {

      this.courrierService
        .ajouterCourrier(this.nouveauCourrier)
        .subscribe(() => {

          this.nouveauCourrier = {
            numero: '',
            objet: '',
            destinataire: '',
            dateEnvoi: '',
            statut: ''
          };

          this.chargerCourriers();

        });

    }

  }

  supprimerCourrier(id: number): void {

    if (confirm('Supprimer ce courrier ?')) {

      this.courrierService
        .supprimerCourrier(id)
        .subscribe(() => {

          this.chargerCourriers();

        });

    }

  }

}