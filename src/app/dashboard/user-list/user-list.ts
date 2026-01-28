import { Component, OnInit } from '@angular/core';
import { UserServices } from '../../core/services/user.services';
import { IUser } from '../../core/models/user.mode';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [NgFor],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  users!:IUser[]
  constructor(private userService:UserServices){}

  ngOnInit(): void {
    this.userService.getUsers()?.subscribe((data)=>{
      console.log('data');
      this.users=data;
    })
  }

  deleteUser(id:string){
  this.userService.deleteUser(id).subscribe({
    next:()=>{
      console.log(this.users);
    },
    error:(err)=>{
      console.log(err);
    }
  })
}
}
