import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicParticipationComponent } from './public-participation.component';

describe('PublicParticipationComponent', () => {
  let component: PublicParticipationComponent;
  let fixture: ComponentFixture<PublicParticipationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PublicParticipationComponent]
    });
    fixture = TestBed.createComponent(PublicParticipationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
