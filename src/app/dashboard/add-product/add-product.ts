import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../core/models/product.mode';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct implements OnInit{
  serverError = '';
  selectedImage!: File;

  productForm = new FormGroup({
    name:new FormControl('',Validators.required),
    price:new FormControl('',Validators.required),
    description:new FormControl('',Validators.required),
    slug: new FormControl('',Validators.required),
    stock: new FormControl('',Validators.required),
    img: new FormControl<File | null>(null,Validators.required),
    category:new FormControl('',Validators.required),
    subCategory:new FormControl('',Validators.required)
  })
  constructor(private productService:ProductService){};
  onImageSelected(event: any) {
    this.selectedImage = event.target.files[0];
  }  
  ngOnInit(): void {}
  onSubmit(){
    // const productData = {
    //   name:this.productForm.value.name!,
    //   price:Number(this.productForm.value.price!),
    //   description:this.productForm.value.description!,
    //   slug: this.productForm.value.slug!,
    //   stock: Number(this.productForm.value.stock!),
    //   imgUrl: this.selectedImage!,
    //   category:this.productForm.value.category!,
    //   subCategory:this.productForm.value.subCategory!
    // }
    const productData = new FormData(); 

    productData.append('name', this.productForm.value.name!);
    productData.append('price', this.productForm.value.price!.toString());
    productData.append('description', this.productForm.value.description!);
    productData.append('slug', this.productForm.value.slug!);
    productData.append('stock', this.productForm.value.stock!.toString());
    productData.append('category', this.productForm.value.category!);
    productData.append('subCategory', this.productForm.value.subCategory!);
    productData.append('img', this.selectedImage); // 👈 نفس مكان imgUrl

    this.productService.addProduct(productData)?.subscribe({
      next: (res) => {
        console.log('Product added', res);
      },
      error: (err) => {
        console.log(err.error);
        this.serverError = err.error.message;
      }    
    });
  }
  }