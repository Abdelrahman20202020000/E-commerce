import { Component, Input } from '@angular/core';
import { IPurchase } from '../../../core/models/purchase.model';
import { PurchaseService } from '../../../core/services/purchase.service';

@Component({
  selector: 'app-purchase',
  imports: [],
  templateUrl: './purchase.html',
  styleUrl: './purchase.css',
})
export class Purchase {
  constructor(private purchaseService:PurchaseService){}
  @Input() purchase!:IPurchase
}
