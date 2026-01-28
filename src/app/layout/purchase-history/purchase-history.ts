import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../core/services/purchase.service';
import { IPurchase } from '../../core/models/purchase.model';

@Component({
  selector: 'app-purchase-history',
  imports: [],
  templateUrl: './purchase-history.html',
  styleUrl: './purchase-history.css',
})
export class PurchaseHistory implements OnInit{
  purchases!:IPurchase[]
  constructor(private purchaseServise:PurchaseService){}
  ngOnInit(): void {
    this.purchaseServise.getMyPurchaseHistory()?.subscribe((data)=>{
      this.purchases=data;
    })
  }
}
