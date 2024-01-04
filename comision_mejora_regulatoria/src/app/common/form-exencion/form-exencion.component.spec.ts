import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormExencionComponent } from './form-exencion.component';

describe('FormExencionComponent', () => {
  let component: FormExencionComponent;
  let fixture: ComponentFixture<FormExencionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FormExencionComponent]
    });
    fixture = TestBed.createComponent(FormExencionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
