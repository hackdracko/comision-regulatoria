import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { AuthService } from 'src/app/_services/auth.service';
import { DummyService } from 'src/app/_services/dummy.service';
import { SessionService } from 'src/app/_services/session.service';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  public form: FormGroup;
  public TEXTS: any;

  constructor(
    private _sessionService: SessionService,
    private _authService: AuthService,
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _router: Router,
    private _dummyService: DummyService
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

  login() {
    this._dummyService.getDummieOcr('obtenerToken.json').then(res => {
      this._sessionService.setToken(res.token);
      this._sessionService.setRole(res.role);
      this.errorMessage();
    });
  }

  errorMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: TextConstants.MESSAGE_LOGIN_TITLE,
      content: TextConstants.MESSAGE_LOGIN_CONTENT,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this._authService.isAuthenticated();
      this._router.navigateByUrl('/main');
    });
  }

  showRecoveryPassword() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '500px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'recovery',
      title: TextConstants.MESSAGE_RECOVERY_TITLE,
      content: TextConstants.MESSAGE_RECOVERY_CONTENT,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_RECOVERY_PASSWORD,
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
    });
  }

  goToSignIn() {
    this._router.navigateByUrl('/login/sign-up');
  }

}