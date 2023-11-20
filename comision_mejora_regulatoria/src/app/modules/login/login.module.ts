import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';

import { LoginRoutingModule } from './login-routing.module';
import { LoginComponent } from './page/login/login.component';
import { DummyService } from 'src/app/_services/dummy.service';
import { SignUpComponent } from './page/sign-up/sign-up.component';


@NgModule({
  declarations: [
    LoginComponent,
    SignUpComponent
  ],
  imports: [
    SharedModule,
    CommonModule,
    LoginRoutingModule
  ],
  providers: [
    DummyService
  ]
})
export class LoginModule { }
