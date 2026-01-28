import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServices } from '../../core/services/user.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-address',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-address.html',
  styleUrl: './add-address.css',
})
export class AddAddress {
  constructor(private userService:UserServices){}
  addressForm=new FormGroup({
    userId:new FormControl('',Validators.required),
    buldingNumber:new FormControl('',Validators.required),
    floor:new FormControl('',Validators.required),
    apartment:new FormControl('',Validators.required),
    streatName:new FormControl('',Validators.required),
    specialMark:new FormControl('',Validators.required),
  })
  onSubmit(){
  const addressdata={
    userId:this.addressForm.value.userId!,
    buldingNumber:Number(this.addressForm.value.buldingNumber!),
    floor:Number(this.addressForm.value.floor!),
    apartment:this.addressForm.value.apartment!,
    streatName:this.addressForm.value.apartment!,
    specialMark:this.addressForm.value.apartment!,
  }
  this.userService.addAddress(addressdata)?.subscribe({
    next: (res) => {
      console.log('Address added', res);
    },
    error: (err) => {
      console.log(err.error);
  }
})

}
}