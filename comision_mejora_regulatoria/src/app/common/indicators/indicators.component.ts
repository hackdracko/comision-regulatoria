import { Component, OnInit } from '@angular/core';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-indicators',
  templateUrl: './indicators.component.html',
  styleUrls: ['./indicators.component.scss']
})
export class IndicatorsComponent {
  public res: any;

  constructor(
    private _sessionService: SessionService,
    private _agendaService: AgendaService) {}


  ngOnInit(): void {
    this.getMetrics();
  }

  getMetrics() {
    this._agendaService.metrics(this._sessionService.getUser().idUser).then(res => {
      this.res = res?.data;
    });
  }
}
