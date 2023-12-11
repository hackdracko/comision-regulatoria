import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { RequestByRolResponseModel } from 'src/app/_models/request-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { DummyService } from 'src/app/_services/dummy.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {
  public TEXTS: any;
  public requests : RequestByRolResponseModel[] | undefined;

  constructor(
    private _sessionService: SessionService,
    private _agendaService: AgendaService,
    private _router: Router) {
    this.TEXTS = TextConstants;
  }

  ngOnInit(): void {
    this.getRequests();
  }

  getRequests() {
    this._agendaService.getRequestByRole(this._sessionService.getUser().idUser).then(res => {
      if(res?.success) {
        this.requests = res.data;
      }
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }
}
