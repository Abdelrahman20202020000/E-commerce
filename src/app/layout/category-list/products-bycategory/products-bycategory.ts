import { Component, OnInit } from '@angular/core';
import { CategoryServices } from '../../../core/services/category.services';
import { IProduct } from '../../../core/models/product.mode';
import { ActivatedRoute } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-products-bycategory',
  imports: [NgFor],
  templateUrl: './products-bycategory.html',
  styleUrl: './products-bycategory.css',
})
export class ProductsBycategory implements OnInit{
  products!:IProduct[]
  constructor(private router:ActivatedRoute,private categoryService:CategoryServices){}
  ngOnInit(): void {
    const id = this.router.snapshot.paramMap.get('id');
    if(id){
    this.categoryService.getProductsByCategory(id)?.subscribe((data)=>{
      this.products = data
    })
    
  }
}
}