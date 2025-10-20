import { Routes } from '@angular/router';

import { Home } from '../componets/home/home';
import { Usuarios } from '../componets/usuarios/usuarios'; 
import { Acercade } from '../componets/acercade/acercade'; 
import { CompoPadreComponent } from '../componets/compo-padre-component/compo-padre-component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // redirección inicial
  { path: 'home', component:Home},
  { path: 'usuarios', component: CompoPadreComponent},
  { path: 'acerca', component: Acercade},
  { path: '**', redirectTo: '/home' } // ruta por defecto si no existe
];
