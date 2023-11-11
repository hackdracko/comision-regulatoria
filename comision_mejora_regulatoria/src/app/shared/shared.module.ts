import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { MaterialModule } from './material.module';
import { MessageComponent } from '../common/message/message.component';

@NgModule({
   imports: [
      FormsModule,
      ReactiveFormsModule,
      HttpClientModule,
      RouterModule,
      CommonModule,
      MaterialModule
   ],
   declarations: [],
   exports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      HttpClientModule,
      RouterModule,
      MaterialModule
   ]
})
export class SharedModule {}