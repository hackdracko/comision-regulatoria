import { Component } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { SessionService } from 'src/app/_services/session.service';
import { UsersService } from 'src/app/_services/users.service';
import { EditUser } from '../edit-user/edit-user.component';
import { MessageComponent } from 'src/app/common/message/message.component';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-sessions',
  templateUrl: './sessions.component.html',
  styleUrls: ['./sessions.component.scss']
})
export class SessionsComponent {
  public TEXTS: any;
  public users : any = [];
  public length: number | undefined;
  public page: number;
  public size: number;

  constructor(
    private _sessionService: SessionService,
    private _usersService: UsersService,
    private _dialog: MatDialog) {
    this.TEXTS = TextConstants;
    this.length = 0;
    this.page = 0;
    this.size = 10;
  }

  ngOnInit(): void {
    this.getSessions();
  }

  getSearch(value: string) {
    this.getSessions(value);
  }

  getSessions(search: string = '') {
    this._usersService.getAllSessions(this.page, this.size, search, this._sessionService.getUser().idUser).then(res => {
      this.users = res?.data;
      this.length = res?.totalElements;
    });
  }

  closeSessionByUser(user: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Borrar sesión',
      content: `¿ Estas seguro de borrar la sesión del usuario ${user.email}?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this._usersService.deleteSessionByUser(this._sessionService.getUser().idUser, user.email).then(res => {
          this.successMessage('Borrar sesión', 'Se elimino la sesión correctamente');
        });
      }
    });
  }


  closeSessions() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Borrar sesión',
      content: `¿ Estas seguro de borrar todas las sesiones activas?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this._usersService.deleteSessionByUser(this._sessionService.getUser().idUser, '').then(res => {
          this.successMessage('Borrar sesión', 'Se cerraron las sesiones correctamente');
        });
      }
    });
  }

  successMessage(title: string, content: string) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: title,
      content: content,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.getSessions();
    });
  }

  getPaginatorEvent(data: PageEvent) {
    this.page = data.pageIndex;
    this.size = data.pageSize;
    this.getSessions();
  }
}
