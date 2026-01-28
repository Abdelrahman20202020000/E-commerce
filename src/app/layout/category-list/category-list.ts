import { Component, OnInit } from '@angular/core';
import { CategoryServices } from '../../core/services/category.services';
import { IGetCategory } from '../../core/models/category.model';
import { IProduct } from '../../core/models/product.mode';
import { Router } from '@angular/router';

@Component({
  selector: 'app-category-list',
  imports: [],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class LayoutCategoryList implements OnInit{
  categories!:IGetCategory[]
  constructor(private router:Router,private categoryService:CategoryServices){}
  ngOnInit(): void {
    this.categoryService.getCategories().subscribe((data)=>{
      this.categories=data;
    })
  }

  getProductsByCategory(id:string){
    this.router.navigate(['/productsbycategory',id]);
  }
}

