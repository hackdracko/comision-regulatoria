import { NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SharedModule } from '@shared/shared.module';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { CatalogsElementsResponseModel, CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { UsersResponseModel } from 'src/app/_models/users-response.model';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { UsersService } from 'src/app/_services/users.service';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    SharedModule
  ]
})
export class EditUser {
  public form: FormGroup;
  public TEXTS: any;
  public dataUser: UsersResponseModel  | undefined;
  public subjects: CatalogsResponseModel | undefined;
  public directions: CatalogsElementsResponseModel[] | undefined;
  public roles: CatalogsResponseModel | undefined;
  private _flagDirection: boolean = true;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _usersService: UsersService,
    private _catalogsService: CatalogsService,
    public dialogRef: MatDialogRef<EditUser>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.dataUser = data.data;
    console.log(data);
    this.TEXTS = TextConstants;
    this.initForm();
    this.getCatalogs();
  }

  initForm() {
    this.form = this._formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      secondLastName: ['', [Validators.required, Validators.minLength(3)]],
      idObligatedSubject: ['', [Validators.required, Validators.minLength(3)]],
      idDirection: ['', [Validators.required, Validators.minLength(3)]],
      telephone: ['', [Validators.required, Validators.minLength(8)]],
      cellphone: ['', [Validators.required, Validators.minLength(8)]],
      idRole: ['', [Validators.required, Validators.minLength(3)]],
      enabled: ['', [Validators.required]],
    });
  }

  fillForm() {
    this.name?.setValue(this.dataUser?.name);
    this.lastName?.setValue(this.dataUser?.lastName);
    this.secondLastName?.setValue(this.dataUser?.secondLastName);
    this.telephone?.setValue(this.dataUser?.telephone);
    this.cellphone?.setValue(this.dataUser?.cellphone);
    let filterSubject = this.subjects?.elements.find(f => f.id === this.dataUser?.idObligatedSubject);
    this.idObligatedSubject?.setValue(filterSubject);
    let filterRol = this.roles?.elements.find(f => f.id === this.dataUser?.role?.id);
    this.idRole?.setValue(filterRol);
    this.enabled?.setValue(this.dataUser?.enabled);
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

  get idRole() {
    return this.form.get('idRole');
  }

  get enabled() {
    return this.form.get('enabled');
  }

  next(): void {
    this.dialogRef.close(true);
  }

  close(): void {
    this.dialogRef.close();
  }

  edit(): void {
    this.form.value.id = this.dataUser?.id;
    this.form.value.idObligatedSubject = this.form.value.idObligatedSubject.id;
    this.form.value.idDirection = this.form.value.idDirection.id;
    this.form.value.idRole = this.form.value.idRole.id;
    this._usersService.update(this.form.value).then(res => {
      this.successMessage();
    });
  }

  getCatalogs() {
    this._catalogsService.getCatalogs().then(res => {
      this.subjects = res?.data.find(f =>  f.catalogName === 'OBLIGATED_SUBJECT');
      this.roles = res?.data.find(f =>  f.catalogName === 'ROLES');
    }).then(() => this.fillForm() ).then(() => this.setIdDirection());
  }

  successMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Edición Usuario',
      content: 'Usuario editado correctamente',
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.next();
    });
  }

  compareValues(option: any, value: any) {
    return option === value;
  }

  compareValuesEnabled(option: any, value: any) {
    return option === value;
  }

  setIdDirection() {
    let idObligated = this.idObligatedSubject?.value;
    if(idObligated) {
      this._catalogsService.getCatalogDirections(idObligated.id).then(res => {
        if(res?.success) {
          this.directions = res.data;
        }
      }).then(() => {
        if(this._flagDirection) {
          let filterDirection = this.directions?.find(f => f.id === this.dataUser?.idDirection);
          this.idDirection?.setValue(filterDirection);
          this._flagDirection = false;
        }
      });
    }
  }


}
