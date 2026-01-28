import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICategory, IProduct } from '../models/product.mode';
import { IGetCategory } from '../models/category.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class CategoryServices {
  constructor(private auth:AuthService,private http:HttpClient){}
  private apiUrl = 'http://localhost:3000/api/v1/category'
  getCategories():Observable<IGetCategory[]>{
    return this.http.get<IGetCategory[]>(`${this.apiUrl}/allcategories`);
  }

  addCategory(category:IGetCategory){
    const token = this.auth.getTokenWithValidation(); 
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })

    return this.http.post<IGetCategory>(this.apiUrl,category,{headers});
  }
  else{
    return null
  }
}

  deleteCategory(id: string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<IGetCategory>(`${this.apiUrl}/${id}`,{headers});
    }
    return null
  }

  getProductsByCategory(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.get<IProduct[]>(`${this.apiUrl}/productsbycategory/${id}`,{headers})
    }
    return null
  }
}
