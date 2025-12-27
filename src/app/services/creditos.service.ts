import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CreditosService {

  private apiUrl = 'http://localhost:8080/servicios/';

  constructor(private http: HttpClient) {}


  obtenerCreditos(idPersona: number): Observable<any> {


    const body = { id: idPersona };

    return this.http.post<any>(this.apiUrl+"getCreditos", body);
  }

    cambiarEstatus(idCredito: number,idEstatus:number): Observable<any> {


    const body = { id: idCredito,estatus:idEstatus };

    return this.http.post<any>(this.apiUrl+"cambiarEstatusCredito", body);
  }

    getEstatus(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}getEstatusCreditos`);
  }
}

