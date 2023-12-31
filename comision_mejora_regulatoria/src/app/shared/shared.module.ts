import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MaterialModule } from './material.module';
import { ErrorsViewerComponent } from '../common/errors-viewer/errors-viewer.component';
import { SessionService } from '../_services/session.service';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';
import { NumbersOnlyDirective } from '../_directives/numbers-only.directive';
import { FormAgendaComponent } from '../common/form-agenda/form-agenda.component';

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
      HeaderComponent,
      NumbersOnlyDirective,
      FormAgendaComponent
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
      HeaderComponent,
      NumbersOnlyDirective,
      FormAgendaComponent
   ],
   providers: [
      SessionService
    ]
})
export class SharedModule {}