import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IGetsubcategory } from '../models/sub-category.mode';
import { AuthService } from './auth.service';
import { IProduct } from '../models/product.mode';

@Injectable({
  providedIn: 'root',
})
export class SubcategoryService {
  constructor(private auth:AuthService,private http:HttpClient){}

  private apiUrl = 'http://localhost:3000/api/v1/subcategory';

  getSubCategories():Observable<IGetsubcategory[]>{
    return this.http.get<IGetsubcategory[]>(`${this.apiUrl}/allcategories`);
  }

  addSubCategory(subCategory:IGetsubcategory){
    const token = this.auth.getTokenWithValidation();
    console.log(token)
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      console.log(subCategory);
      return this.http.post<IGetsubcategory>(this.apiUrl,subCategory,{headers});
    }
    else{
      return null;
    }
  }

  deleteSubCategory(id:string){
    const token = this.auth.getTokenWithValidation();
    if(token){
      const headers = new HttpHeaders({
        Authorization:`Bearer ${token}`
      })
      return this.http.delete<IGetsubcategory>(`${this.apiUrl}/${id}`,{headers});
    }
    return null
  }

    getProductsBySubCategory(id:string){
      const token = this.auth.getTokenWithValidation();
      if(token){
        const headers = new HttpHeaders({
          Authorization:`Bearer ${token}`
        })
        return this.http.get<IProduct[]>(`${this.apiUrl}/productsBysubcategory/${id}`,{headers})
      }
      return null
    }
}


