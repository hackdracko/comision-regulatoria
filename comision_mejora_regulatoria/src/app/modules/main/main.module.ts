import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { DummyService } from 'src/app/_services/dummy.service';
import { MainRoutingModule } from './main-routing.module';
import { IndexComponent } from './index/index.component';
import { RegulatoryAgendaComponent } from './regulatory-agenda/regulatory-agenda.component';
import { SupervisorComponent } from './supervisor/supervisor.component';

@NgModule({
  declarations: [
    IndexComponent,
    RegulatoryAgendaComponent,
    SupervisorComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    MainRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class MainModule { }
