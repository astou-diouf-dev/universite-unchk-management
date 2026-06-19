import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PartenaireService {

  private apiUrl =
    'http://localhost:8080/api/partenaires';

  constructor(private http: HttpClient) {}

  getPartenaires(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ajouterPartenaire(partenaire: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      partenaire
    );
  }

  modifierPartenaire(
  id: number,
  partenaire: any
): Observable<any> {

  return this.http.put<any>(
    `${this.apiUrl}/${id}`,
    partenaire
  );

}
  supprimerPartenaire(id: number): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }

}