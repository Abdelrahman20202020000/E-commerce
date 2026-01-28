import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICart } from '../models/cart.model';
import { IProduct } from '../models/product.mode';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl='http://localhost:3000/api/v1/cart'
  constructor(private auth:AuthService,private http:HttpClient){}
  
  getCarts(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
      Authorization:`Bearar ${token}`
      })
    console.log('here')
      return this.http.get<ICart[]>(this.apiUrl,{headers});
    }
    else{
      return null;
    }
  }

  addProductToCart(productId:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      console.log('here');
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<ICart>(this.apiUrl,{productId},{headers});
    }
    return null
  }

  getMyCart(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      console.log('here');  
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<ICart>(`${this.apiUrl}/one`,{headers})
    }
    return null
  }

  getChangedPriceProducts(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      console.log('here');  
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<ICart>(`${this.apiUrl}/changedprice`,{headers})
    }
    return null
  }

  approvePriceChangd(productId:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      console.log('here');  
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<ICart>(`${this.apiUrl}/approvechanges`,{productId},{headers})
    }
    return null
  }

  refusePriceChangd(productId:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      console.log('here');  
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<ICart>(`${this.apiUrl}/refusechanges/${productId}`,{headers})
    }
    return null
  }

  
  deleteProductFromCart(productId:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<ICart>(`${this.apiUrl}/oneItemFromCart/${productId}`,{headers});
    }
    return null

  }

  clearTheCart(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<ICart>(`${this.apiUrl}/full`,{headers})
    }
    return null
  }
  
}
