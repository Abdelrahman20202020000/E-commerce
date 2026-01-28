import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../core/services/purchase.service';
import { IPurchase } from '../../core/models/purchase.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-purchase-list',
  imports: [NgIf,NgFor],
  templateUrl: './purchase-list.html',
  styleUrl: './purchase-list.css',
})
export class PurchaseList implements OnInit{
    purchases!:IPurchase[];
    filteredPurchases!:IPurchase[];
    constructor(private purchaseService:PurchaseService){}
    filter(status:'all' | 'approved' | 'refused' | 'shipped' | 'recieved' |'refunded'){
      if(status === 'all'){
        this.filteredPurchases=this.purchases
      }
      else if(status==='approved'){
        this.filteredPurchases=this.purchases.filter(p=>p.status==='approved')
      }
      else if(status==='refused'){
        this.filteredPurchases=this.purchases.filter(p=>p.status==='refused')
      }
      else if(status==='shipped'){
        this.filteredPurchases=this.purchases.filter(p=>p.status==='shipped')
      }
      else if(status==='recieved'){
        this.filteredPurchases=this.purchases.filter(p=>p.status==='recieved')
      }
      else if(status==='refunded'){
        this.filteredPurchases=this.purchases.filter(p=>p.status==='refunded')
      }
      else{
        this.filteredPurchases=this.purchases
      }
    }

  ngOnInit(): void {
    this.purchaseService.getAllPurchase()?.subscribe((data)=>{
      this.purchases=data;
      console.log(this.purchases);
      this.filteredPurchases=data;
    })
  }

  acceptPurchase(id:string){
    this.purchaseService.acceptPurchase(id)?.subscribe({
      next:(res)=>{
        console.log('here');
        console.log('Accepted purchase', res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }

  refusePurchase(id:string){
    this.purchaseService.refusePurchase(id)?.subscribe({
      next:(res)=>{
        console.log('here');
        console.log('Accepted purchase', res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }

  changePurchseStatus(purchaseId:string,status:string){
    this.purchaseService.changePurchseStatus(purchaseId,status)?.subscribe({
      next:(res)=>{
        console.log('here');
        console.log('change purchase status', res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }
}
