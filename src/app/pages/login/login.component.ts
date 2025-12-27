import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
   styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  user = '';
  password = '';
  error = '';
  persona:any;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    console.log("datos: "+this.user+" "+this.password);
this.authService.login(this.user, this.password).subscribe({
  next: (response) => {
    console.log('Respuesta completa del backend:', response);
    this.persona = response.persona;
    console.log("nombre "+response.persona.nombre);
    localStorage.setItem('nombre', response.persona.nombre+" "+response.persona.apellidoPaterno+" "+response.persona.apellidoMaterno);
 
    const idPersona = response?.persona?.idPersona;

    if (idPersona) {
      localStorage.setItem('idPersona', idPersona.toString());
      this.router.navigate(['/creditos']);
    } else {
      this.error = 'No se encontró idPersona en la respuesta';
    }
  },
  error: (err) => {
    console.error('Error en login:', err);
    this.error = err.error || 'Error de autenticación';
  }
});

  }
}
