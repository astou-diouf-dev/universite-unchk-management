import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourrierDepartService {

  private apiUrl =
    'http://localhost:8080/api/courriers-depart';

  constructor(
    private http: HttpClient
  ) {}

  getCourriers(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }

  ajouterCourrier(
    courrier: any
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      courrier
    );

  }

  modifierCourrier(
    id: number,
    courrier: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      courrier
    );

  }

  supprimerCourrier(
    id: number
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );

  }

}