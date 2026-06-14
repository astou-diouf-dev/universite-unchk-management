import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormationService {

  private apiUrl = 'http://localhost:8080/api/formations';

  constructor(private http: HttpClient) {}

  getFormations(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ajouterFormation(formation: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, formation);
  }

  modifierFormation(id: number, formation: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      formation
    );
  }

  supprimerFormation(id: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }

}