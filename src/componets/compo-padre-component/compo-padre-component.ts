import { Component, output,EventEmitter } from '@angular/core';
import { CompoHijoComponent } from '../compo-hijo-component/compo-hijo-component'; 

@Component({
  selector: 'app-compo-padre-component',
  standalone:true,
  imports: [CompoHijoComponent],
  templateUrl: './compo-padre-component.html',
  styleUrl: './compo-padre-component.css'
})
export class CompoPadreComponent {
 user = {
    nombre:"Danna",
    apellido:"Moreno"
    
  }
}
