import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../core/services/purchase.service';
import { IPurchase } from '../../core/models/purchase.model';

@Component({
  selector: 'app-approved-refund',
  imports: [],
  templateUrl: './approved-refund.html',
  styleUrl: './approved-refund.css',
})
export class ApprovedRefund implements OnInit {
  constructor(private purchaseService:PurchaseService){}
  purchases!:IPurchase[];

  ngOnInit(): void {
    this.purchaseService.getApprovedRefund().subscribe((data)=>{
      this.purchases=data
    })
  }
}
