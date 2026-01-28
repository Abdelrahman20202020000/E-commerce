import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyPurchaseList } from './my-purchase-list';

describe('MyPurchaseList', () => {
  let component: MyPurchaseList;
  let fixture: ComponentFixture<MyPurchaseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyPurchaseList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyPurchaseList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
