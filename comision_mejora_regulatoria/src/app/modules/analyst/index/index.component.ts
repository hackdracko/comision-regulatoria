import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { RequestByRolResponseModel } from 'src/app/_models/request-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {
  public TEXTS: any;
  public requests : RequestByRolResponseModel[] | undefined;
  public length: number | any;
  public page: number;
  public size: number;

  constructor(
    private _sessionService: SessionService,
    private _agendaService: AgendaService,
    private _router: Router) {
    this.TEXTS = TextConstants;
    this.length = 0;
    this.page = 0;
    this.size = 10;
  }

  ngOnInit(): void {
    this.getRequests();
  }

  getSearch(value: string) {
    this.getRequests(value);
  }

  getRequests(search: string = '') {
    this._agendaService.getRequestByRole(this._sessionService.getUser().idUser, this.page, this.size, search).then(res => {
      if(res?.success) {
        this.requests = res.data;
        this.length = res?.totalElements;
      }
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  getPaginatorEvent(data: PageEvent) {
    this.page = data.pageIndex;
    this.size = data.pageSize;
    this.getRequests();
  }

  downloadFile(idRequest: string) {
    window.open(this._agendaService.downloadFile(idRequest), "_blank");
  }
}
