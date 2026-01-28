import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../core/services/purchase.service';
import { IPurchase } from '../../core/models/purchase.model';

@Component({
  selector: 'app-my-refunds',
  imports: [],
  templateUrl: './my-refunds.html',
  styleUrl: './my-refunds.css',
})

export class MyRefunds implements OnInit{
    constructor(private purchaseService:PurchaseService){}
    purchases!:IPurchase[]
    ngOnInit(): void {
      this.purchaseService.getMyrefunds()?.subscribe((data)=>{
        this.purchases=data;
      })
    }
}
