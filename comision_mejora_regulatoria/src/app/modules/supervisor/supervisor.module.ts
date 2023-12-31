import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SharedModule } from '@shared/shared.module';
import { SupervisorRoutingModule } from './supervisor-routing.module';
import { DummyService } from 'src/app/_services/dummy.service';
import { ViewComponent } from './view/view.component';
import { AssignAnalystComponent } from './assign-analyst/assign-analyst.component';
import { ExcencionComponent } from './excencion/excencion.component';

@NgModule({
  declarations: [
    IndexComponent,
    ViewComponent,
    AssignAnalystComponent,
    ExcencionComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    SupervisorRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class SupervisorModule { }
