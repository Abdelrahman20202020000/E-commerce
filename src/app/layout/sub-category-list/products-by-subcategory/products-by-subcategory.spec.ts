import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsBySubcategory } from './products-by-subcategory';

describe('ProductsBySubcategory', () => {
  let component: ProductsBySubcategory;
  let fixture: ComponentFixture<ProductsBySubcategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsBySubcategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsBySubcategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
