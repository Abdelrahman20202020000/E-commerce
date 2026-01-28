import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutCategoryList } from './category-list';

describe('LayoutCategoryList', () => {
  let component: LayoutCategoryList;
  let fixture: ComponentFixture<LayoutCategoryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutCategoryList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutCategoryList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
