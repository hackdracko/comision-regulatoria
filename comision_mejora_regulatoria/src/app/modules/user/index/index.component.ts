import { Component } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { DummyService } from 'src/app/_services/dummy.service';
import { EditUser } from '../edit-user/edit-user.component';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {
  public TEXTS: any;
  public users : any = [];

  constructor(private _dummyService: DummyService,
    private _dialog: MatDialog) {
    this.TEXTS = TextConstants;
  }

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {
    this._dummyService.getDummieOcr('users.json').then(res => {
      this.users = res.data;
    });
  }

  editUser(user: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '500px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      data: user,
      title: TextConstants.EDIT_USER,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.SAVE,
    }
    const dialogRef = this._dialog.open(EditUser, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
    });
  }
  
  deleteUser(user: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: TextConstants.DELETE_USER,
      content: user.username + ' \n' + TextConstants.CONFIRM_DELETE_USER,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        // TODO delete user
      }
    });
  }
}
