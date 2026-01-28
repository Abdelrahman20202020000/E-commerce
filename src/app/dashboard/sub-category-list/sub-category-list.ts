import { Component, OnInit } from '@angular/core';
import { IGetsubcategory } from '../../core/models/sub-category.mode';
import { SubcategoryService } from '../../core/services/subcategory.service';

@Component({
  selector: 'app-sub-category-list',
  imports: [],
  templateUrl: './sub-category-list.html',
  styleUrl: './sub-category-list.css',
})
export class DashboardSubCategoryList implements OnInit {
  subCategories!:IGetsubcategory[];
  constructor(private subCategoruService:SubcategoryService){}
  ngOnInit(): void {
    this.subCategoruService.getSubCategories().subscribe((data)=>{
      this.subCategories = data;
    })
  }
  deleteSubCategory(id:string){
    this.subCategoruService.deleteSubCategory(id)?.subscribe({
      next:(res)=>{
        console.log('SubCategory deleted', res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }
}
