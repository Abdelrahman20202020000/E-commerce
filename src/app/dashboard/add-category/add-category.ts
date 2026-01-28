import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryServices } from '../../core/services/category.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
  categoryForm = new FormGroup({
    name:new FormControl('',Validators.required),
    slug:new FormControl('',Validators.required)
  })

  constructor(private categoryService:CategoryServices){}

  onSubmit(){
    const categoryData={
      name:this.categoryForm.value.name!,
      slug:this.categoryForm.value.slug!
    }
    this.categoryService.addCategory(categoryData)?.subscribe({
      next: (res) => {
        console.log('Category added', res);
      },
      error: (err) => {
        console.log(err.error);
      }   
    })
  }

  
}
