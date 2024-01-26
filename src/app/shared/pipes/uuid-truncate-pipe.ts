import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
    name: 'uuidTruncate'
})
export class UuidTruncatePipe implements PipeTransform {
    transform(value: string): string {
        if (value && value.length >= 8) {
            return value.substr(0, 8);
        }
        return value;
    }
}
