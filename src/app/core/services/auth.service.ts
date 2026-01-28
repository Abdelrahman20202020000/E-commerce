import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { ILogin, ILoginRes, IUserData } from '../models/auth.model';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/v1/auth';
  private logedIn = new BehaviorSubject<IUserData | null>(null);

  constructor(private http:HttpClient,private router:Router){}

  // checkLogin(){
  //   const token = this.getToken();
  //   if(token){
  //     const decode = this.decodeToken(token);
  //     if(decode){
  //       const expiry = decode.exp * 1000;
  //       if(expiry > Date.now()){
  //         this.logedIn.next(decode);
  //       }
        
  //     }

  //   }
  // }
  // loginData(){
  //   return this.logedIn.asObservable();
  // }
  // logIn(data:ILogin){
  //   return this.http.post<ILoginRes>(this.apiUrl,data).pipe(
  //     tap((res)=>{
  //       this.setToken(res.token);
  //       const decode = this.decodeToken(res.token);
  //       if(decode){
  //         this.logedIn.next(decode);
  //         if(decode.role==='admin'){
  //           // this.router.navigate(['dashboard'])

  //         }
  //         else{
  //           // this._router.navigate([''])
  //                 }
  //       }
  //     })
  //   )
  // }
  
  // decodeToken(token:string): IUserData | null{
  //   try{
  //   const decode = jwtDecode<IUserData>(token);
  // if(decode){
  //   return decode;
  // }
  // return null
  //   }
  //   catch(err){
  // return null
  //   }
  // }
  // token_key='token'
  // private setToken(token:string){
  //   localStorage.setItem(this.token_key,token)
  // }
  // private getToken(){
  //   localStorage.getItem(this.token_key)
  // }
  // private deleteToken(){
  //   localStorage.removeItem(this.token_key);
  // }
  checkLogin(){
    const token = this.getToken();
    if(token){
      const decode = this.decodeToken(token);
      if(decode){
        const expiry = decode.exp * 1000;
        if(expiry > Date.now()){
          this.logedIn.next(decode);
        }
        
      }

    }
  }

  getTokenWithValidation(){
    const token = this.getToken();
    if(token){
      const decode = this.decodeToken(token);
      if(decode){
        console.log(decode.id);
        const expiry = decode.exp * 1000;
        if(expiry > Date.now()){
         return token
        }
      }
    }
     return null;
  }

  loginData(){
    return this.logedIn.asObservable();
  }

  login(data:ILogin){
   return this.http.post<string>(this.apiUrl,data).pipe(
    tap((res)=>{
      this.setToken(res);
      const decode = this.decodeToken(res);
      if(decode){
      // this.logedIn.next(decode);
      console.log(decode.id);
      if(decode.role === 'admin'){
this.router.navigate(['dashboard/users'])
      }
      else{
this.router.navigate([''])
      }
     }
    })
   );
  }


decodeToken(token:string): IUserData | null{
  try{
  const decode = jwtDecode<IUserData>(token);
if(decode){
  return decode;
}
return null
  }
  catch(err){
return null
  }
}

logout(){
  this.deleteToken();
  this.router.navigate(['']);
  this.logedIn.next(null);
}

token_key='token'
private setToken(token:string){
localStorage.setItem(this.token_key,token);
}

private getToken(){
return localStorage.getItem(this.token_key);
}

private deleteToken(){
localStorage.removeItem(this.token_key);
}


}
