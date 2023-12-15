import { NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MaterialModule } from '@shared/material.module';
import { SharedModule } from '@shared/shared.module';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { UpdatePasswordRequestModel } from 'src/app/_models/update-password.request.model';
import { UsersService } from 'src/app/_services/users.service';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    SharedModule
  ]
})
export class MessageComponent {
  public form: FormGroup;
  public TEXTS: any;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _usersService: UsersService,
    public dialogRef: MatDialogRef<MessageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
  }

  initForm() {
    this.form = this._formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      showPassword: [''],
    });
  }

  get username() {
    return this.form.get('username');
  }
  
  get password() {
    return this.form.get('password');
  }

  get showPassword() {
    return this.form.get('showPassword');
  }

  next(): void {
    this.dialogRef.close(true);
  }

  close(): void {
    this.dialogRef.close();
  }

  recovery(): void {
    let data: UpdatePasswordRequestModel = {
      email: this.username?.value,
      password: this.password?.value
    }
    this._usersService.updatePassword(data).then(res => {
      this.recoveryMessage();
    });
  }

  recoveryMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: TextConstants.MESSAGE_RECOVERY_TITLE,
      content: TextConstants.MESSAGE_RECOVERY_SUCCESS,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.dialogRef.close();
    });
  }

}
