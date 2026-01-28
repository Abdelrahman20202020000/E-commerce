import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsBycategory } from './products-bycategory';

describe('ProductsBycategory', () => {
  let component: ProductsBycategory;
  let fixture: ComponentFixture<ProductsBycategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsBycategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsBycategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
