import { ChangeDetectorRef } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { UtilisateurService } from '../../services/utilisateur';

@Component({
  selector: 'app-utilisateurs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './utilisateurs.html',
  styleUrls: ['./utilisateurs.css']
})
export class Utilisateurs implements OnInit {

  utilisateurs: any[] = [];

  nouvelUtilisateur = {
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    role: ''
  };

  utilisateurSelectionne: any = null;

 constructor(
  private utilisateurService: UtilisateurService,
  private cdr: ChangeDetectorRef
) {}
  ngOnInit(): void {
    this.chargerUtilisateurs();
  }

  chargerUtilisateurs(): void {

  console.log('CHARGEMENT UTILISATEURS');

  this.utilisateurService
    .getUtilisateurs()
    .subscribe({
      next: (data: any[]) => {

  console.log('UTILISATEURS RECUS =', data);

  this.utilisateurs = data;

  this.cdr.detectChanges();

  console.log(
    'APRES DETECT =',
    this.utilisateurs.length
  );

},
      error: (err: any) => {
        console.error(err);
      }
    });

}

  ajouterUtilisateur(): void {

    this.utilisateurService
      .ajouterUtilisateur(this.nouvelUtilisateur)
      .subscribe(() => {

        this.nouvelUtilisateur = {
          nom: '',
          prenom: '',
          email: '',
          motDePasse: '',
          role: ''
        };

        this.chargerUtilisateurs();

      });

  }

  modifierUtilisateur(utilisateur: any): void {
    this.utilisateurSelectionne = {
      ...utilisateur
    };
  }

  enregistrerModification(): void {

    this.utilisateurService
      .modifierUtilisateur(
        this.utilisateurSelectionne.id,
        this.utilisateurSelectionne
      )
      .subscribe(() => {

        this.chargerUtilisateurs();

        this.utilisateurSelectionne = null;

      });

  }

  supprimerUtilisateur(id: number): void {

    if (confirm('Supprimer cet utilisateur ?')) {

      this.utilisateurService
        .supprimerUtilisateur(id)
        .subscribe(() => {

          this.chargerUtilisateurs();

        });

    }

  }

}