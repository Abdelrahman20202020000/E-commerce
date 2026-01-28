import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyRefunds } from './my-refunds';

describe('MyRefunds', () => {
  let component: MyRefunds;
  let fixture: ComponentFixture<MyRefunds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyRefunds]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyRefunds);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
