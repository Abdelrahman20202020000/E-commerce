import { Component, OnInit } from '@angular/core';
import { SubcategoryService } from '../../../core/services/subcategory.service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../../core/models/product.mode';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-products-by-subcategory',
  imports: [NgFor],
  templateUrl: './products-by-subcategory.html',
  styleUrl: './products-by-subcategory.css',
})
export class ProductsBySubcategory implements OnInit{
    products!:IProduct[]
  constructor(private subcategoryService:SubcategoryService,private route:ActivatedRoute){}
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.subcategoryService.getProductsBySubCategory(id)?.subscribe((data)=>{
        this.products=data;
      })
    }
  }
}
