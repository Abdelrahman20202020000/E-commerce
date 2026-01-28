import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../core/services/purchase.service';
import { IPurchase } from '../../core/models/purchase.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-my-purchase-list',
  imports: [NgIf],
  templateUrl: './my-purchase-list.html',
  styleUrl: './my-purchase-list.css',
})
export class MyPurchaseList implements OnInit{
    constructor(private purchaseService:PurchaseService){}
    purchases!:IPurchase[]
    ngOnInit(): void {
      this.purchaseService.getMyPurchase()?.subscribe((data)=>{
        this.purchases=data
      })
    }

    cancelPurchase(id:string){
      this.purchaseService.cancelPurchaseByUser(id)?.subscribe({
        next: (res) => {
          console.log('Refund requested',res);
        },
        error: (err) => {
          console.log(err.error);
        }
      })
    }

    refundRequest(purchaseId:string){
      this.purchaseService.refundRequest(purchaseId)?.subscribe({
        next: (res) => {
          console.log('Refund requested',res);
        },
        error: (err) => {
          console.log(err.error);
        } 
      })
    }
}
