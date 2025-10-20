import { Component } from '@angular/core';
import { DB } from './db'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.css']
})

export class UserProfile {
  datos = new DB();
  user = this.datos.users[0];

  
}
