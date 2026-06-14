import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { FormationService } from '../../services/formation';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  Sidebar

  ],
  templateUrl: './formations.html',
  styleUrls: ['./formations.css']
})
export class Formations implements OnInit {

  formations: any[] = [];

  nouvelleFormation = {
    nom: '',
    niveau: '',
    typeFormation: '',
    dateDebut: '',
    dateFin: '',
    montant: 0
  };

  formationSelectionnee: any = null;

  constructor(private formationService: FormationService) {}

  ngOnInit(): void {
    this.chargerFormations();
  }

  chargerFormations(): void {
    this.formationService.getFormations().subscribe({
      next: (data) => this.formations = data,
      error: (err) => console.error(err)
    });
  }

  ajouterFormation(): void {
    this.formationService
      .ajouterFormation(this.nouvelleFormation)
      .subscribe(() => {
        this.chargerFormations();
      });
  }

  modifierFormation(formation: any): void {
    this.formationSelectionnee = { ...formation };
  }

  enregistrerModification(): void {
    this.formationService
      .modifierFormation(
        this.formationSelectionnee.id,
        this.formationSelectionnee
      )
      .subscribe(() => {
        this.chargerFormations();
        this.formationSelectionnee = null;
      });
  }

  supprimerFormation(id: number): void {
    this.formationService
      .supprimerFormation(id)
      .subscribe(() => {
        this.chargerFormations();
      });
  }
}