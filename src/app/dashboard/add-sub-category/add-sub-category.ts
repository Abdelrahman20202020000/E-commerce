import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubcategoryService } from '../../core/services/subcategory.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-sub-category',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-sub-category.html',
  styleUrl: './add-sub-category.css',
})
export class AddSubCategory {
  serverError: any;
  constructor(private subCategoryService:SubcategoryService){}
 subcategoryForm =new FormGroup ({
  name:new FormControl('',Validators.required),
  slug:new FormControl('',Validators.required),
  category:new FormControl('',Validators.required),
 })

 onSubmit(){
  const subcategoryData ={
    name:this.subcategoryForm.value.name!,
    slug:this.subcategoryForm.value.slug!,
    category:this.subcategoryForm.value.category!,
  };



  this.subCategoryService.addSubCategory(subcategoryData)?.subscribe({
    next: (res) => {
      console.log('subcategory added', res);
    },
    error: (err) => {
      console.log(err.error);
      this.serverError = err.error.message;
    }  
  })
}
}
