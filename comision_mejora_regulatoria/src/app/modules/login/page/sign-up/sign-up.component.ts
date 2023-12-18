import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { CatalogsElementsResponseModel, CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { UsersService } from 'src/app/_services/users.service';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent {
  public form: FormGroup;
  public TEXTS: any;
  public subjects: CatalogsResponseModel | undefined;
  public directions: CatalogsElementsResponseModel[] | undefined;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _router: Router,
    private _usersService: UsersService,
    private _catalogsService: CatalogsService
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.getCatalogs();
  }

  initForm() {
    this.form = this._formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      name: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      secondLastName: ['', [Validators.required, Validators.minLength(3)]],
      idObligatedSubject: ['', [Validators.required, Validators.minLength(3)]],
      idDirection: ['', [Validators.required, Validators.minLength(3)]],
      telephone: ['', [Validators.required, Validators.minLength(8)]],
      cellphone: ['', [Validators.required, Validators.minLength(8)]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      showPassword: [''],
    });
    this.idDirection?.disable();
  }

  get email() {
    return this.form.get('email');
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

  get idObligatedSubject() {
    return this.form.get('idObligatedSubject');
  }

  get idDirection() {
    return this.form.get('idDirection');
  }

  get telephone() {
    return this.form.get('telephone');
  }

  get cellphone() {
    return this.form.get('cellphone');
  }
  
  get password() {
    return this.form.get('password');
  }

  get showPassword() {
    return this.form.get('showPassword');
  }

  getCatalogs() {
    this._catalogsService.getCatalogs().then(res => {
      this.subjects = res?.data.find(f =>  f.catalogName === 'OBLIGATED_SUBJECT');
    });
  }

  signUp() {
    this.form.value.idObligatedSubject = this.form.value.idObligatedSubject.id;
    this.form.value.idDirection = this.form.value.idDirection.id;
    this._usersService.create(this.form.value).then(res => {
      if(res.success) {
        this.showMessage();
      }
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

  setIdDirection() {
    let idObligated = this.idObligatedSubject?.value;
    this._catalogsService.getCatalogDirections(idObligated.id).then(res => {
      if(res?.success) {
        this.idDirection?.enable();
        this.directions = res.data;
      }
    });
  }

}
