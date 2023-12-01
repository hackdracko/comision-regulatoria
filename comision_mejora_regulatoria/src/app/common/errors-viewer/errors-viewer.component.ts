import { Component, Injectable, Input } from '@angular/core';
import { AbstractControlDirective, AbstractControl } from '@angular/forms';

@Injectable({
	providedIn: 'root'
})
@Component({
	selector: 'app-errors-viewer',
	templateUrl: './errors-viewer.component.html',
	styleUrls: ['./errors-viewer.component.scss']

})

// 'minlength': (params) => this.message ? this.message : 'El número mínimo de caracteres son: ' + params.requiredLength,
// 'maxlength': (params) => this.message ? this.message : 'El campo no puede tener más de  ' + params.requiredLength + ' caracteres. ',
export class ErrorsViewerComponent {

	@Input()
	public control: any;

	@Input()
	private messageRequired!: string;

	@Input()
	private messageEmail!: string;

	@Input()
	private message!: string;

	@Input()
	private typeCustom!: string;

	errorMessages: any = {
		'required': () => this.messageRequired ? this.messageRequired : 'El campo es requerido',
		'minlength': () => this.message ? this.message : 'El campo no es válido',
		'maxlength': () => this.message ? this.message : 'El campo no es válido',
		'pattern': () => this.message ? this.message : 'El campo no es válido',
		// 'min': (params) => this.message ? this.message : 'El número mínimo válido es ' + params.min,
		// 'max': (params) => this.message ? this.message : 'El número máximo válido es ' + params.max,
		'emailFormat': () => this.messageEmail ? this.messageEmail : 'Introduce un correo válido',
		'email': () => this.messageEmail ? this.messageEmail : 'Introduce un correo válido',
		'rfcFormat': () => this.message ? this.message : 'El RFC no es válido',
		'telFormat': () => this.message ? this.message : 'El número de teléfono es inválido',
		'curpFormat': () => this.message ? this.message : 'El CURP es inválido',
		'complementCurpValidator': () => this.message ? this.message : 'El campo es inválido',
		'dateFormat': () => this.message ? this.message : 'El formato de la fecha es inválido',
		'more18Years': () => this.message ? this.message : 'Edad minima requerida es 18 años',
		'more12Years': () => this.message ? this.message : 'La edad aceptada es entre 12 y 130',
		'moreToday': () => this.message ? this.message : 'La fecha tiene que ser mayor que la fecha actual',
		'validityDateError': () => this.message ? this.message : 'La vigencia no mayor a 10 años',
		'lessToday': () => this.message ? this.message : 'La fecha tiene que ser menor que la fecha actual',
		'invalidCousin': () => this.message ? this.message : 'La prima tiene que ser menor a la suma asegurada',
		'heightError': () => this.message ? this.message : 'Estatura inválida, ej (1.75, 2.00)',
		'more1Years': () => this.message ? this.message : 'La edad aceptada es entre 1 y 130',
		'more0Years': () => this.message ? this.message : 'La edad minima aceptada es de un día',
		'anios130': () => this.message ? this.message : 'La fecha inválida',
		'activityAgeError': () => this.message ? this.message : 'La edad de diagnóstico tiene que ser menor o igual a la edad actual',
		'whiteSpace': () => this.message ? this.message : 'Favor de capturar nombre y apellidos',
    	'denyMexicanNationality': () => this.message ? this.message : 'Ingresar nacionalidad extrangera',
    	'duplicatePhone': () => this.message ? this.message : 'El número ya se ha registrado.'
	};

	shouldShowErrors(): boolean {
		return this.control && this.control.errors && this.control.touched ? true : false;
	}

	listOfErrors(): string[] {
		let errors = Object.keys(this.control.errors ? this.control.errors : false)
			.map(field => this.getMessage(this.typeCustom ? this.typeCustom : field, this.control.errors ? this.control.errors[field] : false));

		let newError: string[] = [];
		newError.push(errors[0]);
		return newError;
	}

	private getMessage(type: string, params: any) {
		return this.errorMessages[type](params);
	}

}