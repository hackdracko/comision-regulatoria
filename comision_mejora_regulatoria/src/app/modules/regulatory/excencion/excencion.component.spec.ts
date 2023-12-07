import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcencionComponent } from './excencion.component';

describe('ExcencionComponent', () => {
  let component: ExcencionComponent;
  let fixture: ComponentFixture<ExcencionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExcencionComponent]
    });
    fixture = TestBed.createComponent(ExcencionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
