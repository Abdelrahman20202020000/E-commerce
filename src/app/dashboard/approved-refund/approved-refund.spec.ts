import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedRefund } from './approved-refund';

describe('ApprovedRefund', () => {
  let component: ApprovedRefund;
  let fixture: ComponentFixture<ApprovedRefund>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovedRefund]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovedRefund);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
