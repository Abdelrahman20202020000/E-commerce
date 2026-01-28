import { Component, Input } from '@angular/core';
import { PurchaseService } from '../../../core/services/purchase.service';
import { IPurchase } from '../../../core/models/purchase.model';

@Component({
  selector: 'app-refund',
  imports: [],
  templateUrl: './refund.html',
  styleUrl: './refund.css',
})
export class Refund {
  constructor(private purchaseService:PurchaseService){}
  @Input() purchase!:IPurchase
}
