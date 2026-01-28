import { Component, Input } from '@angular/core';
import { ICart } from '../../../core/models/cart.model';
import { CartService } from '../../../core/services/cart.service';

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
