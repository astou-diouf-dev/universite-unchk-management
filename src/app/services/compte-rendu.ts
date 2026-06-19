import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompteRenduService {

  private apiUrl = 'http://localhost:8080/api/comptes-rendus';

  constructor(private http: HttpClient) {}

  getCompteRendus(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ajouterCompteRendu(compteRendu: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      compteRendu
    );
  }

  supprimerCompteRendu(id: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}