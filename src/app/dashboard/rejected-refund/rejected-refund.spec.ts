import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedRefund } from './rejected-refund';

describe('RejectedRefund', () => {
  let component: RejectedRefund;
  let fixture: ComponentFixture<RejectedRefund>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RejectedRefund]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectedRefund);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
