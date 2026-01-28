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
export class DashboardProductList implements OnInit{
  products!:IProduct[]
  constructor(private productService:ProductService){}
  ngOnInit(): void {
    this.productService.getProducts().subscribe((data)=>{
      this.products=data;
      console.log(data);
      console.log(Array.isArray(data));
    })
  }


}
