import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSubCategoryList } from './sub-category-list';

describe('DashboardSubCategoryList', () => {
  let component: DashboardSubCategoryList;
  let fixture: ComponentFixture<DashboardSubCategoryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSubCategoryList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardSubCategoryList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
