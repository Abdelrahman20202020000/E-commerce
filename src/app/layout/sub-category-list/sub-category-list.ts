import { Component, OnInit } from '@angular/core';
import { IGetsubcategory } from '../../core/models/sub-category.mode';
import { SubcategoryService } from '../../core/services/subcategory.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-category-list',
  imports: [],
  templateUrl: './sub-category-list.html',
  styleUrl: './sub-category-list.css',
})
export class LayoutSubCategoryList implements OnInit {
  subCategories!:IGetsubcategory[];
  constructor(private router:Router,private subCategoruService:SubcategoryService){}
  ngOnInit(): void {
    this.subCategoruService.getSubCategories().subscribe((data)=>{
      this.subCategories = data;
    })
  }
  getProductsBySubCategory(id:string){
    this.router.navigate(['/productsbysubcategory',id]);
  }
}
