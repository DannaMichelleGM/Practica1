import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserProfile } from '../componets/user-profile/user-profile';
import { CompoPadreComponent } from '../componets/compo-padre-component/compo-padre-component';
import { Routes } from '@angular/router';
import { routes } from './app.routes';
import { Encabezado } from '../componets/encabezado/encabezado';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserProfile,CompoPadreComponent,Encabezado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Bienvenidos todos');
}

