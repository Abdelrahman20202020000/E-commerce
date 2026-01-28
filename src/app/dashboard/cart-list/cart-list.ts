import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { ICart } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart-list',
  imports: [],
  templateUrl: './cart-list.html',
  styleUrl: './cart-list.css',
})
export class CartList implements OnInit{
  carts!:ICart[]
  constructor(private cartService:CartService){}
  ngOnInit(): void {
    this.cartService.getCarts()?.subscribe((data)=>{
      this.carts=data;
    })
  }
}
