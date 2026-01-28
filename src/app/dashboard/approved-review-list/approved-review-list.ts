import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../../core/services/review.service';
import { IReview } from '../../core/models/review.model';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-approved-review-list',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './approved-review-list.html',
  styleUrl: './approved-review-list.css',
})
export class DashboardApprovedReviewList implements OnInit{
  reviews!:IReview[]
  constructor(private reviewService:ReviewService){}
  ngOnInit(): void {
    this.reviewService.getApprovedreviews().subscribe((data)=>{
      this.reviews=data;
    })
  }

  hideReview(id:string){
    this.reviewService.deleteReview(id)?.subscribe({
      next:(res)=>{
        console.log('review hided', res);
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }

}
