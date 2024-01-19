import {DecimalPipe} from '@angular/common';
import {Injectable} from '@angular/core';
import {formatDate as angularFormatDate} from '@angular/common';
import {environment} from "@app/environments/environment";

@Injectable({
    providedIn: 'root'
})
export class UtilService {
    constructor() {
    }

    /**
     * To generate random UUID
     */
    createUUID(): string {
        let s: any[] = [];
        const hexDigits = '0123456789abcdef';
        for (let i = 0; i < 36; i++) {
            s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
        }
        s[14] = '4'; // bits 12-15 of the time_hi_and_version field to 0010
        s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1); // bits 6-7 of the clock_seq_hi_and_reserved to 01
        s[8] = s[13] = s[18] = s[23] = '-';

        const uuid = s.join('');
        return uuid;
    }

    /**
     * Returns the formatted amount with currency e.g.MYR 200.00
     * @param amount Amount in string.
     * @param currency Optional, defaulted to baseCurrency in environment.
     */
    formatCurrency(
        amount: string | number,
        currency: string = environment.currency
    ): string {
        let amt: number;

        // Take out commas if present
        if (typeof amount === 'string') {
            amt = parseFloat(amount.split(',').join(''));
        } else {
            amt = amount;
        }

        // default amount to 0 if it's undefined or null
        if (amt === undefined || amt === null || isNaN(amt)) {
            amt = 0;
        }

        return `${currency ? currency.toUpperCase() : ''} ${new DecimalPipe(
            'en-US'
        ).transform(amt, '1.2-2')}`;
    }

    formatDate(date, pattern: string = 'yyyy-MM-dd') {
        if (date === undefined) { return null; }
        return angularFormatDate(date, pattern, 'en-US');
    }

    extractUseProperty(obj, propertyName) {
        if (obj && obj.hasOwnProperty(propertyName)) {
            return obj[propertyName];
        } else {
            return null;
        }
    }
}
