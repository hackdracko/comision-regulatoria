import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SharedModule } from '@shared/shared.module';
import { AnalystRoutingModule } from './analyst-routing.module';
import { DummyService } from 'src/app/_services/dummy.service';
import { ViewComponent } from './view/view.component';
import { ExcencionComponent } from './excencion/excencion.component';



@NgModule({
  declarations: [
    IndexComponent,
    ViewComponent,
    ExcencionComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    AnalystRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class AnalystModule { }
