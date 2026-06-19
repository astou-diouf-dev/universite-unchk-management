import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { CourrierArriveService } from '../../services/courrier-arrive';

@Component({
  selector: 'app-administration',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './administration.html',
  styleUrls: ['./administration.css']
})
export class Administration implements OnInit {

  courriers: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouveauCourrier = {
    numero: '',
    objet: '',
    expediteur: '',
    dateReception: '',
    statut: ''
  };

  constructor(
    private courrierService: CourrierArriveService
  ) {}

  ngOnInit(): void {
    this.chargerCourriers();
  }

  chargerCourriers(): void {

    this.courrierService
      .getCourriers()
      .subscribe({
        next: (data: any[]) => {

          console.log('COURRIERS =', data);

          this.courriers = data;

        },
        error: (err) => {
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
      expediteur: courrier.expediteur,
      dateReception: courrier.dateReception,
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
            expediteur: '',
            dateReception: '',
            statut: ''
          };

          this.chargerCourriers();

        });

    }

    else {

      this.courrierService
        .ajouterCourrier(this.nouveauCourrier)
        .subscribe(() => {

          this.nouveauCourrier = {
            numero: '',
            objet: '',
            expediteur: '',
            dateReception: '',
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