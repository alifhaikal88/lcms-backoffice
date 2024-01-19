import {AbstractControl} from "@angular/forms";

export function passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const passwordAgain = control.get('passwordAgain');

    if (password && passwordAgain && password.value !== passwordAgain.value) {
        return { 'passwordMismatch': true };
    }

    return null;
}
