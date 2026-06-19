import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NoteServiceEntityService {

  private apiUrl =
    'http://localhost:8080/api/notes-service';

  constructor(
    private http: HttpClient
  ) {}

  getNotes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ajouterNote(note: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      note
    );
  }
  modifierNote(
  id: number,
  note: any
): Observable<any> {

  return this.http.put<any>(
    `${this.apiUrl}/${id}`,
    note
  );

}
  supprimerNote(id: number): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }

}