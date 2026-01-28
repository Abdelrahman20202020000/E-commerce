import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutApprovedReviewList } from './approved-review-list';

describe('LayoutApprovedReviewList', () => {
  let component: LayoutApprovedReviewList;
  let fixture: ComponentFixture<LayoutApprovedReviewList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutApprovedReviewList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutApprovedReviewList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
