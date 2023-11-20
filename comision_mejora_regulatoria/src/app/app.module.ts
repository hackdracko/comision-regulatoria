import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LocationStrategy, PathLocationStrategy } from '@angular/common';

import { CoreModule } from '@core/core.module';
import { SharedModule } from '@shared/shared.module';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { SkeletonComponent } from './layout/skeleton/skeleton.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
 declarations: [
   AppComponent,
   SkeletonComponent
 ],
 imports: [
   BrowserModule,
   BrowserAnimationsModule,
   AppRoutingModule,
   HttpClientModule,
   CoreModule,
   SharedModule
 ],
 providers: [
  {
    provide: LocationStrategy,
    useClass: PathLocationStrategy,
  },
  ],
 bootstrap: [AppComponent],
})
export class AppModule {}