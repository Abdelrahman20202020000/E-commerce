import { Component, Input } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { IProduct } from '../../../core/models/product.mode';
import { Environment } from '../../../../enviroment/enviroment';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})

export class Product {
  constructor(private cartService:CartService,private productService:ProductService){}
  @Input() myProduct!:IProduct;
  staticURL=Environment.STATIC_URL;
  addProductToCart(producId:string){
    this.cartService.addProductToCart(producId)?.subscribe({
      next:()=>{
        console.log("added to cart");
      },
      error:(err)=>{
        console.log(err.message);
      }
    })
  }
}
