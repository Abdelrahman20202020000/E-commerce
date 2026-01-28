import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IPurchase } from '../models/purchase.model';
import { ICart } from '../models/cart.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  private apiUrl='http://localhost:3000/api/v1/purchase'
  constructor(private auth:AuthService,private http:HttpClient){}

  getpurchases():Observable<IPurchase[]>{
    return this.http.get<IPurchase[]>(this.apiUrl);
  }

  getPurchaseRequesrt(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IPurchase[]>(`${this.apiUrl}/purchaserequest`,{headers});
    }
    return null;
  }

  getAllPurchase(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IPurchase[]>(`${this.apiUrl}`,{headers});
    }
    return null;
  }

  acceptPurchase(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IPurchase[]>(`${this.apiUrl}/acceptpurchase/${id}`,null,{headers});
    }
    return null;
  }

  refusePurchase(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IPurchase>(`${this.apiUrl}/refusepurchase/${id}`,null,{headers});
    }
    return null;
  }

  changePurchseStatus(purchaseId:string,status:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.put<IPurchase>(`${this.apiUrl}/changepurchsestatus/${purchaseId}/status`,{status},{headers});
    }
    return null;
  }

  changeRefundStatus(purchaseId:string,status:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.put<IPurchase>(`${this.apiUrl}/changerefundstatus/${purchaseId}/status`,{status},{headers});
    }
    return null;
  }

  createPurchase(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IPurchase>(this.apiUrl,null,{headers});
    }
    return null;
  }

  getMyPurchase(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IPurchase[]>(`${this.apiUrl}/mypurchase`,{headers});
    }
    return null
  }

  refundRequest(purchaseId:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IPurchase>(`${this.apiUrl}/refund`,{purchaseId},{headers});
    }
    return null
  }

  cancelPurchaseByUser(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<IPurchase>(`${this.apiUrl}/cancelmypurchase/${id}`,{headers});
    }
    return null
  }

  getMyPurchaseHistory(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IPurchase[]>(`${this.apiUrl}/purchaseHistory`,{headers});
    }
    return null    
  }

  getMyrefunds(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IPurchase[]>(`${this.apiUrl}/myrefunds`,{headers});
    }
    return null
  }

  getRefundRequests(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IPurchase[]>(`${this.apiUrl}/refundrequest`,{headers});
    }
    return null
  }

  approveRefund(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.patch<IPurchase>(`${this.apiUrl}/approverefund/${id}`,null,{headers});
    }
    return null
  }

  getApprovedRefund():Observable<IPurchase[]>{
    return this.http.get<IPurchase[]>(`${this.apiUrl}`)
  }

  getRejectedRefund():Observable<IPurchase[]>{
    return this.http.get<IPurchase[]>(this.apiUrl);
  }

  rejectRefund(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IPurchase>(`${this.apiUrl}/rejectrefund/${id}`,null,{headers});
    }
    return null
  }
}
