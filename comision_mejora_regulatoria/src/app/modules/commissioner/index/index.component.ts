import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { PostingRequestModel } from 'src/app/_models/posting-request.model';
import { RequestByRolResponseModel } from 'src/app/_models/request-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { DummyService } from 'src/app/_services/dummy.service';
import { SessionService } from 'src/app/_services/session.service';
import { MessageComponent } from 'src/app/common/message/message.component';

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
    private _router: Router,
    private _dialog: MatDialog) {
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

  continuityRequest(idRequest: string) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Asignación a comisionado',
      content: `¿Estás seguro de firmar la propuesta?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        const postingRequest: PostingRequestModel = {
          idAuthor: this._sessionService.getUser().idUser,
          idRequest: idRequest
        }
        this._agendaService.continuityRequest(postingRequest).then(res => {
          if(res) {
            this.getRequests();
          }
        });
      } else {
        this.getRequests();
      }
    });
  }

  getPaginatorEvent(data: PageEvent) {
    this.page = data.pageIndex;
    this.size = data.pageSize;
    this.getRequests();
  }
}
