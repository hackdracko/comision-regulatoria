import { DOCUMENT, NgIf } from '@angular/common';
import { Component, Inject, Renderer2 } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '@shared/shared.module';

@Component({
  selector: 'app-signature',
  templateUrl: './signature.component.html',
  styleUrls: ['./signature.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    SharedModule
  ]
})
export class SignatureComponent {
  private _script: any;

  constructor(
    private _renderer2: Renderer2,
    @Inject(DOCUMENT) private _document: Document,
    public dialogRef: MatDialogRef<SignatureComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.loadScript();
  }

  loadScript() {
    debugger;
    this._script = this._renderer2.createElement('script');
    this._script.type = `text/javascript`;
    this._script.text = `
        {
          window.mifiel=window.mifiel||[],function(){"use strict";for(var e=["widget"],i=function(e){return function(){window.mifiel.push([e].concat(Array.prototype.slice.call(arguments,0)))}},t=0;t<e.length;t++){var n=e[t];window.mifiel[n]||(window.mifiel[n]=i(n))}if(!document.getElementById("misfiel-js")){var c=document.createElement("script"),o=document.getElementsByTagName("script")[0];c.type="text/javascript",c.id="mifielss-js",c.async=!0,c.src="https://app-sandbox.mifiel.com/sign-widget-v1.0.0.js?locale=es",o.parentNode.insertBefore(c,o)}}();
        }
    `;

    this._renderer2.appendChild(this._document.body, this._script);
    this.openDocumentToSign(this.data.id);
  }

  openDocumentToSign(id: string) {
    console.log(this.data);
    window.mifiel.widget({
      widgetId: id,
      appendTo: this.data.id,
      successBtnText: 'Salir',
      onSuccess: {
        // Código a ejecutar después de que el firmante firme correctamente y haga clic en el botón,
        // puede ser una URL como 'mifiel.com' o una función()
        callToAction: function() {
          close();
        },
      },
      onError: {
        // Manejo de errores: función de escucha a ejecutar cuando ocurre un error
        listener: function(e: any){
        // Código a ejecutar después de que ocurra un error
        },
        // Código a ejecutar después de que ocurra un error, puede ser una URL como 'mifiel.com' o una función()
        callToAction: 'https://www.mifiel.com',
      },
    });
  }

  close(): void {
    this._renderer2.removeChild(this._document.body, this._script);
    this.dialogRef.close();
  }
}
