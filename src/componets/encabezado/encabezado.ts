import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
//import { NgForOf } from "../../../node_modules/@angular/common/index";

@Component({
  selector: 'app-encabezado',
standalone: true,
  imports: [RouterLink, RouterLinkActive, Encabezado,CommonModule,FormsModule],
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css'

})
export class Encabezado {
menu = [
    { label: 'Home', path: '/home' },
    { label: 'Usuarios', path: '/usuarios' },
    { label: 'Acerca de', path: '/acerca' }
  ];

}
