import { Component, OnInit } from '@angular/core';
import { UserServices } from '../../core/services/user.services';
import { IUser } from '../../core/models/user.mode';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-account',
  imports: [NgFor],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit{
  constructor(private userService:UserServices){}
  user!:IUser

  ngOnInit(): void {
    this.userService.getUserData()?.subscribe((data)=>{
      this.user=data
    })
  }

  activeAddress(addId:string){
    console.log(addId);
    this.userService.activeAddress(addId)?.subscribe({
      next: (res) => {
        console.log('Address activated', res);
      },
      error: (err) => {
        console.log(err.error);
    }
    })
  }
}
