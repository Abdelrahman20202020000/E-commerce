import { Component, Input } from '@angular/core';
import { IPurchase } from '../../../core/models/purchase.model';
import { PurchaseService } from '../../../core/services/purchase.service';

@Component({
  selector: 'app-refund',
  imports: [],
  templateUrl: './refund.html',
  styleUrl: './refund.css',
})
export class Refund {
  constructor(private purchase:PurchaseService){}
  @Input() myPyrchase!:IPurchase
}
