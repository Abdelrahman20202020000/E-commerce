import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReviewService } from '../../core/services/review.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-review',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-review.html',
  styleUrl: './add-review.css',
})
export class AddReview {
  constructor(private reviewService:ReviewService){}
  reviewForm = new FormGroup({
    user:new FormControl('',Validators.required),
    opinion:new FormControl('',Validators.required)
  })

  onSubmit(){
    const review={
    opinion:this.reviewForm.value.opinion!
  }
  this.reviewService.addReview(review)?.subscribe({
    next: () => {
      console.log('Review added');
    },
    error: (err) => {
      console.log(err.error);
    } 
  })
  }
}
