import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { AnalystsResponseModel } from 'src/app/_models/analysts-response.model';
import { AssignAnalystRequestModel } from 'src/app/_models/assign-analyst-request.model';
import { PostingRequestModel } from 'src/app/_models/posting-request.model';
import { RequestByRolResponseModel } from 'src/app/_models/request-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';
import { UsersService } from 'src/app/_services/users.service';
import { MessageComponent } from 'src/app/common/message/message.component';
import { OpinionsComponent } from '../opinions/opinions.component';
import { PageEvent } from '@angular/material/paginator';
import { SignatureComponent } from 'src/app/common/signature/signature.component';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {
  public TEXTS: any;
  public requests : RequestByRolResponseModel[] | undefined;
  public analysts: AnalystsResponseModel[] | undefined;
  public length: number | any;
  public page: number;
  public size: number;

  constructor(
    private _sessionService: SessionService,
    private _agendaService: AgendaService,
    private _usersService: UsersService,
    private _dialog: MatDialog,
    private _router: Router) {
    this.TEXTS = TextConstants;
    this.length = 0;
    this.page = 0;
    this.size = 10;
  }

  ngOnInit(): void {
    this.getRequests();
    this.getAnalysts();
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

  posting(flag: boolean, request: RequestByRolResponseModel) {
    const message = flag ? `¿Estás seguro de publicar. ${request.nameRegulatoryProposal}?` : `¿Estás seguro de retirar la publicación. ${request.nameRegulatoryProposal}?`;
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Publicación Agenda Regulatoria',
      content: message,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        const postingRequest: PostingRequestModel = {
          idAuthor: this._sessionService.getUser().idUser,
          idRequest: request.idRequest
        }
        this._agendaService.postingRequest(postingRequest).then(res => {
          if(res?.success) {
            this.getRequests();
          }
        });
      }
    });
  }

  remove(request: RequestByRolResponseModel) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Eliminar solicitud',
      content: `¿Estás seguro de eliminar esta solicitud. ${request.nameRegulatoryProposal}?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        const postingRequest: PostingRequestModel = {
          idAuthor: this._sessionService.getUser().idUser,
          idRequest: request.idRequest
        }
        this._agendaService.removeRequest(postingRequest).then(res => {
          if(res?.success) {
            this.getRequests();
          }
        });
      }
    });
  }

  getAnalysts() {
    this._usersService.getAnalysts().then(res => {
      if(res?.success) {
        this.analysts = res?.data;
      }
    });
  }

  assignAnalyst($value: any, request: RequestByRolResponseModel) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Asignación de analista',
      content: `¿Estás seguro de asignar esta solicitud a ${$value.value.name} ${$value.value.lastName} ${$value.value.secondLastName} ?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        const assignAnalystRequest: AssignAnalystRequestModel = {
          idRequest: request.idRequest,
          idUser: $value.value.id
        }
        this._agendaService.assignAnalyst(assignAnalystRequest).then(resAssign => {
          if(resAssign?.success){
            this.assignedAnalyst();
          }
        });
      } else {
        this.getRequests();
      }
    });
  }

  assignedAnalyst() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Asignación de analista',
      content: `La solicitud fue asignada correctamente.`,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        this.getRequests();
      }
    });
  }

  reloadRequests(value: boolean) {
    if(value) {
      this.getRequests();
    }
  }

  showOpinions(idRequest: string) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '800px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      data: idRequest
    }
    const dialogRef = this._dialog.open(OpinionsComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
    });
  }

  continuityRequest(idRequest: string) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Asignación a comisionado',
      content: `¿Estás seguro de asignar esta solicitud al Comisionado?`,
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

  getReport(idRequest: string) {
    window.open(this._agendaService.getReport(idRequest), "_blank");
  }

  downloadFile(idRequest: string) {
    window.open(this._agendaService.downloadFile(idRequest), "_blank");
  }

  getPaginatorEvent(data: PageEvent) {
    this.page = data.pageIndex;
    this.size = data.pageSize;
    this.getRequests();
  }

  // signature(idRequest: string) {
  //   const dialogConfig = new MatDialogConfig();
  //   dialogConfig.width = '600px';
  //   dialogConfig.disableClose = true;
  //   dialogConfig.data = {
  //     id: idRequest
  //   }
  //   const dialogRef = this._dialog.open(SignatureComponent, dialogConfig);

  //   dialogRef.afterClosed().subscribe(result => {

  //   });
  // }
}
