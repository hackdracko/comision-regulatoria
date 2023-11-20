import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MaterialModule } from './material.module';
import { MessageComponent } from '../common/message/message.component';
import { ErrorsViewerComponent } from '../common/errors-viewer/errors-viewer.component';
import { SessionService } from '../_services/session.service';
import { AuthService } from '../_services/auth.service';
import { MenuService } from '../_services/menu.service';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';

@NgModule({
   imports: [
      FormsModule,
      ReactiveFormsModule,
      HttpClientModule,
      RouterModule,
      CommonModule,
      MaterialModule
   ],
   declarations: [
      ErrorsViewerComponent,
      FooterComponent,
      HeaderComponent
   ],
   exports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      HttpClientModule,
      RouterModule,
      MaterialModule,
      ErrorsViewerComponent,
      FooterComponent,
      HeaderComponent
   ],
   providers: [
      AuthService,
      SessionService,
      MenuService
    ]
})
export class SharedModule {}