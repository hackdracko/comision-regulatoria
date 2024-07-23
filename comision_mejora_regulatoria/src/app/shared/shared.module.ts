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
import { FormExanteComponent } from '../common/form-exante/form-exante.component';
import { SearcherComponent } from '../common/searcher/searcher.component';
import { PaginatorComponent } from '../common/paginator/paginator.component';
import { FormDictamenComponent } from '../common/form-dictamen/form-dictamen.component';
import { IndicatorsComponent } from '../common/indicators/indicators.component';
import { AngularEditorModule } from '@kolkov/angular-editor';

@NgModule({
   imports: [
      FormsModule,
      ReactiveFormsModule,
      HttpClientModule,
      RouterModule,
      CommonModule,
      MaterialModule,
      AngularEditorModule
   ],
   declarations: [
      ErrorsViewerComponent,
      FooterComponent,
      HeaderComponent,
      NumbersOnlyDirective,
      FormAgendaComponent,
      FormExencionComponent,
      FormExanteComponent,
      FormDictamenComponent,
      IndicatorsComponent,
      SearcherComponent,
      PaginatorComponent
   ],
   exports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      HttpClientModule,
      RouterModule,
      MaterialModule,
      AngularEditorModule,
      ErrorsViewerComponent,
      FooterComponent,
      HeaderComponent,
      NumbersOnlyDirective,
      FormAgendaComponent,
      FormExencionComponent,
      FormExanteComponent,
      FormDictamenComponent,
      IndicatorsComponent,
      SearcherComponent,
      PaginatorComponent,
   ],
   providers: [
      SessionService
    ]
})
export class SharedModule {}