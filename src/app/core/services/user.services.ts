import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser, IUsersRes } from '../models/user.mode';
import { IAddress } from '../models/address.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class UserServices {
  constructor(private auth:AuthService,private http:HttpClient){}

  private apiUrl = 'http://localhost:3000/api/v1/user';

  getUsers(){
    const token = this.auth.getTokenWithValidation();
if(token){
  const headers = new HttpHeaders({
    Authorization:`Bearer ${token}`
  })
  return this.http.get<IUser[]>(this.apiUrl,{headers}); 
}  
  return null
  }

  addUser(user:IUser):Observable<IUser>{
    return this.http.post<IUser>(this.apiUrl,user);
  }

  getUserData(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IUser>(`${this.apiUrl}/one`,{headers})
    }
    return null
  }

  deleteUser(id:string):Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  addAddress(address:IAddress){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IAddress>(`${this.apiUrl}/addaddress`,address,{headers})
    }  
    return null
  }

  activeAddress(addId:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IUser>(`${this.apiUrl}/activeaddress`,{addId},{headers});
    }
    return null;  
  }
}
