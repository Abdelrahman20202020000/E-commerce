import { Component, NgModule, OnInit } from '@angular/core';
import { ICart } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart.service';
import { NgFor } from '@angular/common';
import { Environment } from '../../../enviroment/enviroment';
import { PurchaseService } from '../../core/services/purchase.service';

@Component({
  selector: 'app-my-cart',
  imports: [NgFor],
  templateUrl: './my-cart.html',
  styleUrl: './my-cart.css',
})
export class MyCart implements OnInit{
  myCart!:ICart
  changedPriceProducts!:ICart
  staticURL=Environment.STATIC_URL;

  constructor(private purchaseService:PurchaseService,private cartService:CartService){}
  ngOnInit(): void {
    this.cartService.getMyCart()?.subscribe((data)=>{
      this.myCart = data;
    })
    this.cartService.getChangedPriceProducts()?.subscribe((data)=>{
      console.log(data);
      this.changedPriceProducts=data
      console.log(this.changedPriceProducts);
    })
  }

  approveChanges(producId:string){
    this.cartService.approvePriceChangd(producId)?.subscribe({
      next: (res) => {
        console.log('Approve changes');
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }

  refusePriceChangd(producId:string){
    this.cartService.refusePriceChangd(producId)?.subscribe({
      next: (res) => {
        console.log('Refuse changes',res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })

  }

  createPurchase(){
    this.purchaseService.createPurchase()?.subscribe({
      next: (res) => {
        console.log('Purchase created',res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }

  deleteProductFromCart(productId:string){
    this.cartService.deleteProductFromCart(productId)?.subscribe({
      next:()=>{
        console.log("Deleted from cart");
      },
      error:(err)=>{
        console.log(err.error);
      }
    })
  }

  deleteFullCart(){
    this.cartService.clearTheCart()?.subscribe({
      next:()=>{
        console.log("Deleted from cart");
      },
      error:(err)=>{
        console.log(err.error);
      }
    })
  }
}
