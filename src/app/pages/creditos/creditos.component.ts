import { Component, OnInit } from '@angular/core';
import { CreditosService } from '../../services/creditos.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-creditos',
  templateUrl: './creditos.component.html',
    styleUrls: ['./creditos.component.css'],
})

export class CreditosComponent implements OnInit {

  creditos: any[] = [];
  lstEstatus:any[]=[];
  persona:any;
  usuario = '';
  constructor(private creditosService: CreditosService) {}

  ngOnInit(): void {
  const idPersonaStr = localStorage.getItem('idPersona');
  this.usuario = localStorage.getItem('usuario') || '';
    this.persona=localStorage.getItem('nombre');
    
    console.log("persona: "+this.persona);
  if (!idPersonaStr) {
    console.error('No hay idPersona');
    return;
  }

  const idPersona = Number(idPersonaStr);

  this.creditosService.obtenerCreditos(idPersona).subscribe({
    next: (response) => {
      

      this.creditos = response.creditos; // solo los créditos
      console.log("Créditos:", this.creditos);
    },
    error: () => {
      console.error('Error al obtener créditos');
    }
  });
   this.getEstatusCreditos();
}

getEstatusCreditos(){
  console.log("entra para sacar los estatus: ");
  this.creditosService.getEstatus().subscribe({
    next:(response)=>{
this.lstEstatus=response.estatus;

    },
    error: () => {
      console.error('Error al obtener estatus');
    }
  })
}

onCambioEstatus(credito: any) {
  const idCredito = credito.idCredito;
  const idEstatusCredito = credito.estatusCredito.idEstatusCredito;

  this.creditosService.cambiarEstatus(idCredito, idEstatusCredito)
    .subscribe({
      next: () => {
        console.log('Estatus actualizado correctamente');
      },
      error: () => {
        console.error('Error al actualizar estatus');
      }
    });
}

}
