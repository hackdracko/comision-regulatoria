import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { AnalystsResponseModel } from 'src/app/_models/analysts-response.model';
import { AssignAnalystRequestModel } from 'src/app/_models/assign-analyst-request.model';
import { RequestByRolResponseModel } from 'src/app/_models/request-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-assign-analyst',
  templateUrl: './assign-analyst.component.html',
  styleUrls: ['./assign-analyst.component.scss']
})
export class AssignAnalystComponent {
  public TEXTS: any;
  @Input() idRequest: string | undefined;
  @Input() analysts: AnalystsResponseModel[] | undefined;
  @Input() request: RequestByRolResponseModel | undefined;
  @Output() reloadRequests = new EventEmitter<boolean>();

  constructor(
    private _agendaService: AgendaService,
    private _dialog: MatDialog) {
    this.TEXTS = TextConstants;
  }

  compareValues(option: any, value: any) {
    return option.id === value?.user?.id;
  }

  assignAnalyst($value: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Asignación de analista',
      content: `¿Estás seguro de asignar esta solicitud a ${$value.value.name} ${$value.value.lastName} ${$value.value.secondLastName}?`,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        const assignAnalystRequest: AssignAnalystRequestModel = {
          idRequest: this.idRequest!,
          idUser: $value.value.id
        }
        this._agendaService.assignAnalyst(assignAnalystRequest).then(resAssign => {
          if(resAssign?.success){
            this.assignedAnalyst();
          }
        });
      } else {
        this.reloadRequests.emit(true);
      }
    });
  }

  assignedAnalyst() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Asignación de analista',
      content: `La solicitud fue asignada correctamente.`,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      this.reloadRequests.emit(true);
    });
  }
}
