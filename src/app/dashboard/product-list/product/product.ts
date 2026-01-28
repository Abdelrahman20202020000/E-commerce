import { Component, Input } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { IProduct } from '../../../core/models/product.mode';
import { Environment } from '../../../../enviroment/enviroment';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})

export class Product {
  constructor(private productService:ProductService){}
  @Input() myProduct!:IProduct;
  staticURL=Environment.STATIC_URL;
  products!:IProduct[]

  deleteProduct(id:string){
    this.productService.deleteProduct(id)?.subscribe({
      next:()=>{
      console.log('Deleted');
    },
    error:(err)=>{
      console.log(err);
    }
  })
  }
}
