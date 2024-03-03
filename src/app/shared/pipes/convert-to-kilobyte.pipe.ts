import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'convertToKilobyte'
})
export class ConvertToKilobytePipe implements PipeTransform {

    transform(value: any, ...args: any[]): any {
        if (value === null || value === undefined || isNaN(value)) {
            return '0 kB'; // or return null if you want to display nothing
        }

        // Convert bytes to kilobytes
        const kilobytes = value / 1024;

        // Apply formatting (you can adjust it as needed)
        return kilobytes.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' kB';
    }

}
