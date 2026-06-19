import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InsertionService {

  private apiUrl =
    'http://localhost:8080/api/insertions';

  constructor(private http: HttpClient) {}

  getInsertions(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ajouterInsertion(insertion: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      insertion
    );
  }

  modifierInsertion(
  id: number,
  insertion: any
): Observable<any> {

  return this.http.put<any>(
    `${this.apiUrl}/${id}`,
    insertion
  );

}
  supprimerInsertion(id: number): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }

}