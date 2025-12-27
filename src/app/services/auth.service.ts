import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/servicios/validaIngreso';

  constructor(private http: HttpClient) {}

  login(user: string, password: string): Observable<any> {
    console.log("Datos por enviar: "+user+" "+password);
    return this.http.post<any>(this.apiUrl, {
      user,
      password
    });
  }
}
