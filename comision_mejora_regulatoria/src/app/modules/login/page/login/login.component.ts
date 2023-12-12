import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { AuthService } from 'src/app/_services/auth.service';
import { DummyService } from 'src/app/_services/dummy.service';
import { SessionService } from 'src/app/_services/session.service';
import { MessageComponent } from 'src/app/common/message/message.component';
import * as CryptoJS from 'crypto-js';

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
      username: ['admin@gobpuebla.com', [Validators.required, Validators.email]],
      password: ['go$bp%ue(bl@', [Validators.required, Validators.minLength(5)]],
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
    this.obfuscate();
  }

  errorMessage(message: string) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: TextConstants.MESSAGE_LOGIN_TITLE,
      content: message,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);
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

  obfuscate() {
    const iterationCount = 1000;
    const keySize = 128 / 32;
    const iv = 'F27D5C9927726BCEFE7510B1BDD3D137';
    const salt =
      '3FF2EC019C627B945225DEBAD71A01B6985FE84C95A70EB132882F88C0A59A55';
    const passPhrase = 'qSgECNDOJZWVYDhA';
    const key = CryptoJS.PBKDF2(
      passPhrase,
      CryptoJS.enc.Hex.parse(salt),
      {
        keySize: keySize,
        iterations: iterationCount
      }
    );
    const encryptedUser = CryptoJS.AES.encrypt(this.username?.value, key, {
      iv: CryptoJS.enc.Hex.parse(iv)
    });
    const ciphertextUser = encryptedUser.ciphertext.toString(
      CryptoJS.enc.Base64
    );
    const encryptedPass = CryptoJS.AES.encrypt(this.password?.value, key, {
      iv: CryptoJS.enc.Hex.parse(iv)
    });
    const ciphertextPass = encryptedPass.ciphertext.toString(
      CryptoJS.enc.Base64
    );
    const data = {
      param1: ciphertextUser,
      param2: ciphertextPass
    };
    console.log('Obfuscate');
    console.log(data);
    this._authService.getToken(data).subscribe(res => {
      let token = res.headers.get('X-Auth-Token');
      this._sessionService.setToken(token);
      this._sessionService.setUser(res.body);
      this._authService.isAuthenticated();
      let route = '';
      switch (res.body.role.name) {
        case 'ADMIN':
          route = '/user/index';
          break;
        case 'REGULATORY_AGENDA':
          route = '/regulatory/index';
          break;
        case 'SUPERVISOR':
          route = '/supervisor/index';
          break;
        case 'ANALYST':
          route = '/analyst/index';
          break;
        default:
          route = '/regulatory/index';
          break;
      }
      this._router.navigateByUrl(route);
    }, ((error: any) => {
      this.errorMessage(error.error.message);
    }));
    // this._dummyService.getDummieOcr('obtenerToken.json').then(res => {
    //   this._sessionService.setToken(res.token);
    //   this._sessionService.setUser(res);
    //   this.errorMessage();
    // });
  }

}