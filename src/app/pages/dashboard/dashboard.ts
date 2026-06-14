import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Sidebar } from '../../components/sidebar/sidebar';

import { EtudiantService } from '../../services/etudiant';
import { FormationService } from '../../services/formation';
import { UtilisateurService } from '../../services/utilisateur';
import { EnseignantService } from '../../services/enseignant';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    Sidebar
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  nombreEtudiants = 0;
  nombreFormations = 0;
  nombreEnseignants = 0;
  nombreUtilisateurs = 0;

  constructor(
    private etudiantService: EtudiantService,
    private formationService: FormationService,
    private enseignantService: EnseignantService,
    private utilisateurService: UtilisateurService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.etudiantService.getEtudiants().subscribe({
      next: (data: any[]) => {
        this.nombreEtudiants = data.length;
        this.cdr.detectChanges();
      }
    });

    this.formationService.getFormations().subscribe({
      next: (data: any[]) => {
        this.nombreFormations = data.length;
        this.cdr.detectChanges();
      }
    });

    this.enseignantService.getEnseignants().subscribe({
      next: (data: any[]) => {
        this.nombreEnseignants = data.length;
        this.cdr.detectChanges();
      }
    });

    this.utilisateurService.getUtilisateurs().subscribe({
      next: (data: any[]) => {
        this.nombreUtilisateurs = data.length;
        this.cdr.detectChanges();
      }
    });

  }

}