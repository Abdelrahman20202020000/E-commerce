import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../../core/services/review.service';
import { IReview } from '../../core/models/review.model';

@Component({
  selector: 'app-review-list',
  imports: [],
  templateUrl: './review-list.html',
  styleUrl: './review-list.css',
})
export class ReviewList implements OnInit {
  reviews!:IReview[]
  constructor(private reviewService:ReviewService){}
  ngOnInit(): void {
    this.reviewService.getReviews()?.subscribe((data)=>{
      this.reviews=data;
    })
  }
  aprroveReview(id: string | undefined){
    if (!id) {
      console.error('Review ID is undefined');
      return;
    }
    this.reviewService.approveReview(id)?.subscribe({
      next:(res)=>{
        console.log('Approved Review', res);  
        this.ngOnInit();
      },
      error: (err) => {
        console.log(err.error);
      } 
    })
  }
}
