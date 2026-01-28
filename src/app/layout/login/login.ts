import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private _authService:AuthService){}
  login(loginForm:NgForm){
  this._authService.login(loginForm.value).subscribe({
  next:(res)=>{
  console.log(res);
  
  },
  error:(err)=>{
   console.log(err)
  },
  complete:()=>{
  console.log('done');
  
  }
  })
  
  }
  
}
