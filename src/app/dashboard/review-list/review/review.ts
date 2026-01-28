import { Component, Input } from '@angular/core';
import { ReviewService } from '../../../core/services/review.service';
import { IReview } from '../../../core/models/review.model';

@Component({
  selector: 'app-review',
  imports: [],
  templateUrl: './review.html',
  styleUrl: './review.css',
})
export class Review {
  constructor(private reviewService:ReviewService){}
  @Input() myReview!:IReview
}
