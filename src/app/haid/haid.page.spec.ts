import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HaidPage } from './haid.page';

describe('HaidPage', () => {
  let component: HaidPage;
  let fixture: ComponentFixture<HaidPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HaidPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
