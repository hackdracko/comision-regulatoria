import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { SharedModule } from '@shared/shared.module';
import { UserRoutingModule } from './user-routing.module';
import { DummyService } from 'src/app/_services/dummy.service';
import { SessionsComponent } from './sessions/sessions.component';

@NgModule({
  declarations: [
    IndexComponent,
    SessionsComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    UserRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class UserModule { }