import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDictamenComponent } from './form-dictamen.component';

describe('FormDictamenComponent', () => {
  let component: FormDictamenComponent;
  let fixture: ComponentFixture<FormDictamenComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FormDictamenComponent]
    });
    fixture = TestBed.createComponent(FormDictamenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
