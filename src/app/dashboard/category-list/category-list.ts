import { Component, OnInit } from '@angular/core';
import { CategoryServices } from '../../core/services/category.services';
import { IGetCategory } from '../../core/models/category.model';

@Component({
  selector: 'app-category-list',
  imports: [],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class DashboardCategoryList implements OnInit{
  categories!:IGetCategory[]
  constructor(private categoryService:CategoryServices){}
  ngOnInit(): void {
    this.categoryService.getCategories().subscribe((data)=>{
      this.categories=data;
    })
  }
  deleteCategory(id:string){
    this.categoryService.deleteCategory(id)?.subscribe({
      next: (res) => {
        console.log(id);
        console.log('Category deleted', res);
      },
      error: (err) => {
        console.log(err.error);
      }  
    })
  }
}
