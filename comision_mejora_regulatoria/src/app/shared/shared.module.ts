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
import { FormExencionComponent } from '../common/form-exencion/form-exencion.component';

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
      FormAgendaComponent,
      FormExencionComponent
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
      FormAgendaComponent,
      FormExencionComponent
   ],
   providers: [
      SessionService
    ]
})
export class SharedModule {}