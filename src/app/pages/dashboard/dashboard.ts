import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Sidebar } from '../../components/sidebar/sidebar';
import { DashboardService } from '../../services/dashboard';

import { Chart } from 'chart.js/auto';

import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    Sidebar
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  stats: any = {};

  constructor(
  private dashboardService: DashboardService,
  private router: Router,
  private cdr: ChangeDetectorRef
) {}


  ngOnInit(): void {
    this.chargerStats();
  }

  chargerStats(): void {

    this.dashboardService
      .getStats()
      .subscribe({
        next: (data: any) => {

  this.stats = data;

  this.cdr.detectChanges();

  setTimeout(() => {
    this.creerGraphique();
  }, 100);

},
        error: (err: any) => {
          console.error(err);
        }
      });

  }

  naviguer(url: string): void {
    this.router.navigate([url]);
  }

  creerGraphique(): void {

    new Chart('statsChart', {
      type: 'bar',
      data: {
        labels: [
          'Étudiants',
          'Enseignants',
          'Formations',
          'Utilisateurs',
          'Partenaires',
          'Stages',
          'Insertions'
        ],
        datasets: [{
          label: 'Statistiques',
          data: [
            this.stats.etudiants || 0,
            this.stats.enseignants || 0,
            this.stats.formations || 0,
            this.stats.utilisateurs || 0,
            this.stats.partenaires || 0,
            this.stats.stages || 0,
            this.stats.insertions || 0
          ]
        }]
      }
    });

  }

}