import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutSubCategoryList } from './sub-category-list';

describe('LayoutSubCategoryList', () => {
  let component: LayoutSubCategoryList;
  let fixture: ComponentFixture<LayoutSubCategoryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutSubCategoryList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutSubCategoryList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
