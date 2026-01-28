import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {ICreateProduct, IProduct} from '../models/product.mode'
import { AuthService } from './auth.service';
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private auth:AuthService,private http:HttpClient){}

  private apiURL = 'http://localhost:3000/api/v1/product';
  

  getProducts():Observable<IProduct[]>{
    return this.http.get<IProduct[]>(this.apiURL);
  }
  addProduct(product:any){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<ICreateProduct>(this.apiURL,product,{headers});
  }else{
    return null
  }
}
  deleteProduct(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete(`${this.apiURL}/${id}`,{headers});
    }
    return null;
  }

  getNewArrives(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IProduct[]>(`${this.apiURL}/newarrives`,{headers})
    }
    return null
  }

  getBestSellers(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IProduct[]>(`${this.apiURL}/bestsellers`,{headers})
    }
    return null
  }
}
