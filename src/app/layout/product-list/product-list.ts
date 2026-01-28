import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/product.mode';
import { ProductService } from '../../core/services/product.service';
import { Product } from './product/product';
import { NgFor } from '@angular/common';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-list',
  imports: [Product,NgFor],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class LayoutProductList implements OnInit{
  products!:IProduct[]
  newProducts!:IProduct[]
  bestSellers!:IProduct[]
  constructor(
    private productService:ProductService,
    private cartService:CartService
  ){}
  ngOnInit(): void {
    this.productService.getNewArrives()?.subscribe((data)=>{
      console.log(data);
      this.newProducts=data;
    })
    this.productService.getBestSellers()?.subscribe((data)=>{
      console.log(data);
      this.bestSellers=data;
    })
    this.productService.getProducts().subscribe((data)=>{
      console.log(data);
      this.products=data;
    })
  }


}
