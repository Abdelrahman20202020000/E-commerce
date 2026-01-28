import { Component, Input } from '@angular/core';
import { SubcategoryService } from '../../../core/services/subcategory.service';
import { IGetsubcategory } from '../../../core/models/sub-category.mode';
@Component({
  selector: 'app-sub-category',
  imports: [],
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.css',
})
export class SubCategory {
  constructor(private subCategoryService:SubcategoryService){}
  @Input() mySubCategory!:IGetsubcategory
}
