import { Component, Input } from '@angular/core';
import { UserServices } from '../../../core/services/user.services';
import { IUser } from '../../../core/models/user.mode';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  constructor(private userService:UserServices){}

  @Input() myUser!:IUser
}
