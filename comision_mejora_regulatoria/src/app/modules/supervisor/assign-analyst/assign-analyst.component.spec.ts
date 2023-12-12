import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignAnalystComponent } from './assign-analyst.component';

describe('AssignAnalystComponent', () => {
  let component: AssignAnalystComponent;
  let fixture: ComponentFixture<AssignAnalystComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssignAnalystComponent]
    });
    fixture = TestBed.createComponent(AssignAnalystComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
