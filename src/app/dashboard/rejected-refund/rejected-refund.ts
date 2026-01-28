import { Component } from '@angular/core';
import { IPurchase } from '../../core/models/purchase.model';
import { PurchaseService } from '../../core/services/purchase.service';

@Component({
  selector: 'app-rejected-refund',
  imports: [],
  templateUrl: './rejected-refund.html',
  styleUrl: './rejected-refund.css',
})
export class RejectedRefund {
  constructor(private purchaseService:PurchaseService){}
  purchases!:IPurchase[];

  ngOnInit(): void {
    this.purchaseService.getRejectedRefund().subscribe((data)=>{
      this.purchases=data
    })
  }
}
