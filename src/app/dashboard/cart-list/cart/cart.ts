import { Component, Input } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { ICart } from '../../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(private cartService:CartService){}
  @Input() myCart!:ICart
}
