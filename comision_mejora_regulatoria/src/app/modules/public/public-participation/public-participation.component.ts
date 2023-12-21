import { NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '@shared/shared.module';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { PublicService } from 'src/app/_services/public.service';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-public-participation',
  templateUrl: './public-participation.component.html',
  styleUrls: ['./public-participation.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    SharedModule
  ]
})
export class PublicParticipationComponent {
  public form: FormGroup;
  public TEXTS: any;
  public sectors: CatalogsResponseModel | undefined;
  public ageRanges: CatalogsResponseModel | undefined;
  public entities: CatalogsResponseModel | undefined;
  public options: CatalogsResponseModel | undefined;
  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _catalogsService: CatalogsService,
    private _publicService: PublicService,
    public dialogRef: MatDialogRef<PublicParticipationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.TEXTS = TextConstants;
    this.getCatalogsPublic();
    this.initForm();
  }

  initForm() {
    this.form = this._formBuilder.group({
      idSector: ['', [Validators.required]],
      idAgeRange: ['', [Validators.required]],
      idEntity: ['', [Validators.required]],
      idOptions: ['', [Validators.required]],
      comments: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  getCatalogsPublic() {
    this._catalogsService.getPublicOpinion().then(res => {
      this.sectors = res?.data.find(f =>  f.catalogName === 'SECTORS');
      this.ageRanges = res?.data.find(f =>  f.catalogName === 'AGE_RANGE');
      this.entities = res?.data.find(f =>  f.catalogName === 'ENTITIES');
      this.options = res?.data.find(f =>  f.catalogName === 'OPTIONS');
    });
  }

  next(): void {
    this.dialogRef.close(true);
  }

  close(): void {
    this.dialogRef.close();
  }

  get idSector() {
    return this.form.get('idSector');
  }

  get idAgeRange() {
    return this.form.get('idAgeRange');
  }

  get idEntity() {
    return this.form.get('idEntity');
  }

  get idOptions() {
    return this.form.get('idOptions');
  }

  get comments() {
    return this.form.get('comments');
  }

  save() {
    this.form.value.idRequest = this.data.data.idRequest;
    this.form.value.idSector = this.form.value.idSector.id;
    this.form.value.idAgeRange = this.form.value.idAgeRange.id;
    this.form.value.idEntity = this.form.value.idEntity.id;
    this.form.value.idOptions = this.form.value.idOptions.id;
    this._publicService.create(this.form.value).then(res => {
      if(res.success) {
        this.successMessage();
      }
    });
  }

  compareValues(option: any, value: any) {
    return option.id === value;
  }

  successMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: this.data.title,
      content: ` El comentario a la propuesta ${this.data.data.nameRegulatoryProposal} se generó correctamente`,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.next();
    });
  }
}