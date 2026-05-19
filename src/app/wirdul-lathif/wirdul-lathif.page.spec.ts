import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WirdulLathifPage } from './wirdul-lathif.page';

describe('WirdulLathifPage', () => {
  let component: WirdulLathifPage;
  let fixture: ComponentFixture<WirdulLathifPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WirdulLathifPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
