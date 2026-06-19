import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../components/sidebar/sidebar';
import { CompteRenduService } from '../../services/compte-rendu';

@Component({
  selector: 'app-communication',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],
  templateUrl: './communication.html',
  styleUrls: ['./communication.css']
})
export class Communication implements OnInit {

  compteRendus: any[] = [];

  nouveauCompteRendu = {
    titre: '',
    type: '',
    dateReunion: '',
    contenu: ''
  };

  constructor(
    private compteRenduService: CompteRenduService
  ) {}

  ngOnInit(): void {
    this.chargerCompteRendus();
  }

  chargerCompteRendus(): void {

    this.compteRenduService
      .getCompteRendus()
      .subscribe({
        next: (data: any[]) => {

  console.log('COMPTE RENDUS =', data);

  this.compteRendus = data;

},
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  ajouterCompteRendu(): void {

    this.compteRenduService
      .ajouterCompteRendu(this.nouveauCompteRendu)
      .subscribe(() => {

        this.nouveauCompteRendu = {
          titre: '',
          type: '',
          dateReunion: '',
          contenu: ''
        };

        this.chargerCompteRendus();

      });

  }

  supprimerCompteRendu(id: number): void {

    if (confirm('Supprimer ce compte rendu ?')) {

      this.compteRenduService
        .supprimerCompteRendu(id)
        .subscribe(() => {
          this.chargerCompteRendus();
        });

    }

  }

}