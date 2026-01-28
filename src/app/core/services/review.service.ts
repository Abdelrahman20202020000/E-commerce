import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IReview } from '../models/review.model';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  constructor(private auth:AuthService,private http:HttpClient){}
  private apiUrl = 'http://localhost:3000/api/v1/review'
  
  getReviews(){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IReview[]>(`${this.apiUrl}/allreviews`,{headers});
    }
    return null
  }

  addReview(review:IReview){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.post<IReview>(this.apiUrl,review,{headers});
    }
    return null
  }

  approveReview(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.patch<IReview>(`${this.apiUrl}/${id}`,null,{headers});
    }
    return null;
  }

  getApprovedreviews():Observable<IReview[]>{
    return this.http.get<IReview[]>(`${this.apiUrl}/approved`);
  }

  deleteReview(id: string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<IReview>(`${this.apiUrl}/${id}`,{headers});
    }
    return null
  }
}
