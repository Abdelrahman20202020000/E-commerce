import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../core/services/purchase.service';
import { IPurchase } from '../../core/models/purchase.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-refund-list',
  imports: [NgIf,NgFor],
  templateUrl: './refund-list.html',
  styleUrl: './refund-list.css',
})
export class RefundList implements OnInit{
  constructor(private purchaseService:PurchaseService){}
  purchases!:IPurchase[];
  filteredPurchases!:IPurchase[];
  filter(status: 'all' | 'refunded' | 'rejected refund'){
    if(status==='all'){
      this.filteredPurchases=this.purchases
    }
    else if(status==='refunded'){
      this.filteredPurchases=this.purchases.filter(p=>p.status==='refunded')
    }
    else if(status==='rejected refund'){
      this.filteredPurchases=this.purchases.filter(p=>p.status==='rejected refund')
    }
  }
  ngOnInit(): void {
    this.purchaseService.getRefundRequests()?.subscribe((data)=>{
      this.filteredPurchases=data
      this.purchases=data
    })
  }
  approveRefund(id:string){
    this.purchaseService.approveRefund(id)?.subscribe({
      next:(res)=>{
        console.log('approved refund',res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  rejectRefund(id:string){
    this.purchaseService.rejectRefund(id)?.subscribe({
      next:(res)=>{
        console.log('rejected refund',res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  changeRefundStatus(purchaseId:string,status:string){
    this.purchaseService.changeRefundStatus(purchaseId,status)?.subscribe({
      next:(res)=>{
        console.log('rejected refund',res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

}
