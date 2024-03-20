import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { RequestByRolResponseModel } from 'src/app/_models/request-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { DummyService } from 'src/app/_services/dummy.service';
import { SessionService } from 'src/app/_services/session.service';
import { SignatureComponent } from 'src/app/common/signature/signature.component';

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
    private _dialog: MatDialog,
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

  signature() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '600px';
    dialogConfig.disableClose = true;
    const dialogRef = this._dialog.open(SignatureComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {

    });
  }
}
