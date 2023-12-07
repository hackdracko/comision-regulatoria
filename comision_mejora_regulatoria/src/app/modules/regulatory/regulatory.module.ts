import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SharedModule } from '@shared/shared.module';
import { RegulatoryRoutingModule } from './regulatory-routing.module';
import { DummyService } from 'src/app/_services/dummy.service';
import { CreateComponent } from './create/create.component';
import { ExcencionComponent } from './excencion/excencion.component';



@NgModule({
  declarations: [
    IndexComponent,
    CreateComponent,
    ExcencionComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    RegulatoryRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class RegulatoryModule { }
