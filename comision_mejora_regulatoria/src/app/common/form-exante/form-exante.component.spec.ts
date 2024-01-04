import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormExanteComponent } from './form-exante.component';

describe('FormExanteComponent', () => {
  let component: FormExanteComponent;
  let fixture: ComponentFixture<FormExanteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FormExanteComponent]
    });
    fixture = TestBed.createComponent(FormExanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
