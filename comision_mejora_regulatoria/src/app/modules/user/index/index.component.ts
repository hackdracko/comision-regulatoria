import { Component } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { EditUser } from '../edit-user/edit-user.component';
import { MessageComponent } from 'src/app/common/message/message.component';
import { UsersService } from 'src/app/_services/users.service';
import { SessionService } from './../../../_services/session.service';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {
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
    this.getUsers();
  }

  getSearch(value: string) {
    this.getUsers(value);
  }

  getUsers(search: string = '') {
    this._usersService.get(this.page, this.size, search).then(res => {
      this.users = res?.data;
      this.length = res?.totalElements;
    });
  }

  editUser(user: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '500px';
    dialogConfig.height = '90%';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      data: user,
      title: TextConstants.EDIT_USER,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.SAVE,
    }
    const dialogRef = this._dialog.open(EditUser, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.getUsers();
      }
    });
  }

  deleteUser(user: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: TextConstants.DELETE_USER,
      content: `¿ ${TextConstants.CONFIRM_DELETE_USER} ${user.email}?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this._usersService.delete(user.id, this._sessionService.getUser().idUser).then(res => {
          this.successMessage();
        });
      }
    });
  }

  successMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Eliminación Usuario',
      content: 'Usuario eliminado correctamente',
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.getUsers();
    });
  }

  getPaginatorEvent(data: PageEvent) {
    this.page = data.pageIndex;
    this.size = data.pageSize;
    this.getUsers();
  }
}
