import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BadaSholatPage } from './bada-sholat.page';

describe('BadaSholatPage', () => {
  let component: BadaSholatPage;
  let fixture: ComponentFixture<BadaSholatPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BadaSholatPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
