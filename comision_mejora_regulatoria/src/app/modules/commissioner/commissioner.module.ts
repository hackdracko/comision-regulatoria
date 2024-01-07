import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { CommissionerRoutingModule } from './commissioner-routing.module';
import { IndexComponent } from './index/index.component';
import { ViewComponent } from './view/view.component';



@NgModule({
  declarations: [
    IndexComponent,
    ViewComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    CommissionerRoutingModule
  ],
})
export class CommissionerModule { }
