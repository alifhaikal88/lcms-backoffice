import {FormControl, FormGroup} from '@angular/forms';
import {formatDate as angularFormatDate} from '@angular/common';

export function createObjectURL(fileName: string, data: Blob) {
    const url = URL.createObjectURL(data);
    const a = document.createElement('a');
    document.body.appendChild(a);
    a.setAttribute('style', 'display:none');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    a.remove();
}

export function copyText(val: string) {
    const selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = val;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
}

export function formatDate(date: string | number | Date | undefined, pattern: string = 'yyyy-MM-dd') {
    if (date === undefined) {
        return null;
    }
    return angularFormatDate(date, pattern, 'en-US');
}

export function extractUseProperty(obj: any, propertyName: any) {
    if (obj && obj.hasOwnProperty(propertyName)) {
        return obj[propertyName];
    } else {
        return null;
    }
}

export function capitalizeWord(word: string): string {
    word = word.toLowerCase();
    word = word.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    return word.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('-');
}

export function validateFormFields(formGroup: FormGroup) {
    const fields = Object.keys(formGroup.controls);
    for (const field of fields) {
        const control = formGroup.get(field);
        if (control instanceof FormControl) {
            control.markAsTouched({onlySelf: true});
        } else if (control instanceof FormGroup) {
            validateFormFields(control);
        }
    }
}

export function toDate(val: any): Date | null {
    return (val) ? new Date(val) : null;
}

