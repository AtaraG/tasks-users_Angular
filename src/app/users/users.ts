import { Component, input, output } from '@angular/core';
import { userobj } from './user.model';
@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {

  user=input.required<userobj>();
  isSelected = input<boolean>(false); 
}
