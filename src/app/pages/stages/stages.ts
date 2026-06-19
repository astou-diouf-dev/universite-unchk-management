import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { StageService } from '../../services/stage';

@Component({
  selector: 'app-stages',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './stages.html',
  styleUrls: ['./stages.css']
})
export class Stages implements OnInit {

  stages: any[] = [];

  modeEdition = false;
  idEdition = 0;

  nouveauStage = {
    entreprise: '',
    poste: '',
    etudiant: '',
    dateDebut: '',
    dateFin: ''
  };

  constructor(
    private stageService: StageService
  ) {}

  ngOnInit(): void {
    this.chargerStages();
  }

  chargerStages(): void {

    this.stageService
      .getStages()
      .subscribe({
        next: (data: any[]) => {
          this.stages = data;
        },
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  editerStage(stage: any): void {

    this.modeEdition = true;

    this.idEdition = stage.id;

    this.nouveauStage = {
      entreprise: stage.entreprise,
      poste: stage.poste,
      etudiant: stage.etudiant,
      dateDebut: stage.dateDebut,
      dateFin: stage.dateFin
    };

  }

  ajouterStage(): void {

    if (this.modeEdition) {

      this.stageService
        .modifierStage(
          this.idEdition,
          this.nouveauStage
        )
        .subscribe(() => {

          this.modeEdition = false;
          this.idEdition = 0;

          this.nouveauStage = {
            entreprise: '',
            poste: '',
            etudiant: '',
            dateDebut: '',
            dateFin: ''
          };

          this.chargerStages();

        });

    } else {

      this.stageService
        .ajouterStage(this.nouveauStage)
        .subscribe(() => {

          this.nouveauStage = {
            entreprise: '',
            poste: '',
            etudiant: '',
            dateDebut: '',
            dateFin: ''
          };

          this.chargerStages();

        });

    }

  }

  supprimerStage(id: number): void {

    if (confirm('Supprimer ce stage ?')) {

      this.stageService
        .supprimerStage(id)
        .subscribe(() => {

          this.chargerStages();

        });

    }

  }

}