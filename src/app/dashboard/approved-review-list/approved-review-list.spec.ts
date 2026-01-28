import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardApprovedReviewList } from './approved-review-list';

describe('DashboardApprovedReviewList', () => {
  let component: DashboardApprovedReviewList;
  let fixture: ComponentFixture<DashboardApprovedReviewList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardApprovedReviewList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardApprovedReviewList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
