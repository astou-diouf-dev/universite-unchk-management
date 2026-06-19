import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CirculaireService {

  private apiUrl =
    'http://localhost:8080/api/circulaires';

  constructor(
    private http: HttpClient
  ) {}

  getCirculaires(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ajouterCirculaire(circulaire: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      circulaire
    );
  }

  modifierCirculaire(
  id: number,
  circulaire: any
): Observable<any> {

  return this.http.put<any>(
    `${this.apiUrl}/${id}`,
    circulaire
  );

}
  supprimerCirculaire(id: number): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }

}