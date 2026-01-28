import { Component } from '@angular/core';
import { UserServices } from '../../core/services/user.services';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {
  constructor(private userService:UserServices){}
  userForm=new FormGroup({
    firstName:new FormControl('',Validators.required),
    lastName:new FormControl('',Validators.required),
    age:new FormControl('',Validators.required),
    email:new FormControl('',Validators.required),
    pass: new FormControl('',Validators.required),
    confirmPassord:new FormControl('',Validators.required),
    phone:new FormControl('',Validators.required),
    buldingNumber:new FormControl('',Validators.required),
    floor:new FormControl('',Validators.required),
    apartment:new FormControl('',Validators.required),
    streatName:new FormControl('',Validators.required),
    specialMark:new FormControl('',Validators.required),
  })

  onSubmit(){
    const userData ={
      firstName:this.userForm.value.firstName!,
      lastName:this.userForm.value.lastName!,
      email:this.userForm.value.email!,
      age:Number(this.userForm.value.age!),
      pass:this.userForm.value.pass!,
      phone:this.userForm.value.phone!,
      buldingNumber:Number(this.userForm.value.buldingNumber!),
      floor:Number(this.userForm.value.floor!),
      apartment:this.userForm.value.buldingNumber!,
      streatName:this.userForm.value.buldingNumber!,
      specialMark:this.userForm.value.buldingNumber!
    }
    this.userService.addUser(userData).subscribe({
      next: (res) => {
        console.log('Product added', res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }
}
