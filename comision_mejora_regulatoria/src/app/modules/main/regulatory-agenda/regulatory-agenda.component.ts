import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { DummyService } from 'src/app/_services/dummy.service';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-regulatory-agenda',
  templateUrl: './regulatory-agenda.component.html',
  styleUrls: ['./regulatory-agenda.component.scss']
})
export class RegulatoryAgendaComponent {

  public form: FormGroup;
  public TEXTS: any;

  constructor(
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
      name: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      secondLastName: ['', [Validators.required, Validators.minLength(3)]],
      subject: ['', [Validators.required, Validators.minLength(3)]],
      address: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      showPassword: [''],
    });
  }

  get username() {
    return this.form.get('username');
  }

  get name() {
    return this.form.get('name');
  }

  get lastName() {
    return this.form.get('lastName');
  }

  get secondLastName() {
    return this.form.get('secondLastName');
  }

  get subject() {
    return this.form.get('subject');
  }

  get address() {
    return this.form.get('address');
  }

  get phone() {
    return this.form.get('phone');
  }
  
  get password() {
    return this.form.get('password');
  }

  get showPassword() {
    return this.form.get('showPassword');
  }

  signUp() {
    this._dummyService.getDummieOcr('login.json').then(res => {
      this.showMessage();
    });
  }

  showMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: TextConstants.SIGNUP_REGISTER_SUCCESS,
      content: TextConstants.SIGNUP_SUCCESS,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this._router.navigateByUrl('/login');
    });
  }

}
