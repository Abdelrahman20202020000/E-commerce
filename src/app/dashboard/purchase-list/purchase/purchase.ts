import { Component, Input } from '@angular/core';
import { PurchaseService } from '../../../core/services/purchase.service';
import { IPurchase } from '../../../core/models/purchase.model';

@Component({
  selector: 'app-purchase',
  imports: [],
  templateUrl: './purchase.html',
  styleUrl: './purchase.css',
})
export class Purchase {
  constructor(private purchaseService:PurchaseService){}
  @Input() myPurchase!:IPurchase
}
