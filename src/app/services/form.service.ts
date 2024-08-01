import {Injectable} from '@angular/core';
import {AbstractControl, ValidationErrors} from '@angular/forms';

@Injectable({
    providedIn: 'root'
})
export class FormService {
    constructor() {
    }
}

export function PasswordValidator(
    control: AbstractControl
): ValidationErrors | null {
    // check if password contains at least 1 letter and 1 number, min 8 characters
    return !/^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+){8,}/i.test(control.value)
        ? {password: {value: control.value}}
        : null;
}
