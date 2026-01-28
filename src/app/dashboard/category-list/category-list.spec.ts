import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardCategoryList } from './category-list';

describe('DashboardCategoryList', () => {
  let component: DashboardCategoryList;
  let fixture: ComponentFixture<DashboardCategoryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardCategoryList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardCategoryList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
