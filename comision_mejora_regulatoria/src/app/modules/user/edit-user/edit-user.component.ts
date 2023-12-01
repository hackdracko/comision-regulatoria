import { NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MaterialModule } from '@shared/material.module';
import { SharedModule } from '@shared/shared.module';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { DummyService } from 'src/app/_services/dummy.service';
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

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _dummyService: DummyService,
    public dialogRef: MatDialogRef<EditUser>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log(data);
    this.TEXTS = TextConstants;
    this.initForm();
  }

  initForm() {
    this.form = this._formBuilder.group({
      name: ['', [Validators.required], Validators.minLength(3)],
      lastName: ['', [Validators.required], Validators.minLength(3)],
      secondLastName: ['', [Validators.required], Validators.minLength(3)],
      address: ['', [Validators.required], Validators.minLength(3)],
      phone: ['', [Validators.required], Validators.minLength(3)],
      profile: ['', [Validators.required], Validators.minLength(3)],
      status: ['', [Validators.required], Validators.minLength(3)],
    });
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

  get address() {
    return this.form.get('address');
  }

  get phone() {
    return this.form.get('phone');
  }

  get profile() {
    return this.form.get('profile');
  }

  get status() {
    return this.form.get('status');
  }

  next(): void {
    this.dialogRef.close(true);
  }

  close(): void {
    this.dialogRef.close();
  }

  edit(): void {
    this._dummyService.getDummieOcr('recovery.json').then(res => {
      this.successMessage();
    });
  }

  successMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Edicion Usuario',
      content: 'Usuario editado correctamente',
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.dialogRef.close();
    });
  }

}
