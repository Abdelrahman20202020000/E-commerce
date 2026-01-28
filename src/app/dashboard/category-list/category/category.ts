import { Component, Input } from '@angular/core';
import { CategoryServices } from '../../../core/services/category.services';
import { IGetCategory } from '../../../core/models/category.model';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  constructor(private categoryService:CategoryServices){}
  @Input() myCategory!:IGetCategory
}
