import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegulatoryAgendaComponent } from './regulatory-agenda.component';

describe('RegulatoryAgendaComponent', () => {
  let component: RegulatoryAgendaComponent;
  let fixture: ComponentFixture<RegulatoryAgendaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegulatoryAgendaComponent]
    });
    fixture = TestBed.createComponent(RegulatoryAgendaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
