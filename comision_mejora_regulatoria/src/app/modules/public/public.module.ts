import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SharedModule } from '@shared/shared.module';
import { DummyService } from 'src/app/_services/dummy.service';
import { PublicRoutingModule } from './public-routing.module';



@NgModule({
  declarations: [
    IndexComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    PublicRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class PublicModule { }
