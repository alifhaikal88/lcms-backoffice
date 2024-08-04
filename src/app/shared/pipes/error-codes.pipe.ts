import { Pipe, PipeTransform } from '@angular/core';

// Description mapping based on the code
const descriptionMapping: { [key: string]: string } = {
    'E0001': ' One (1) Application per account only',
    'E0002': 'Two (2) Applications per account only',
    'E0003': 'Contribution period must be more than 1 year',
    'E0004': 'Contribution period must be more than 2 year',
    'E0005': 'Contribution period must be more than 3 year',
    'E0006': 'Contribution period must be more than 5 year',
    'E0007': 'Contribution period must be more than 10 year',
    'E0008': 'Contribution period must be more than 15 year',
    'E0009': 'Insufficient fund in account 1',
    'E0010': 'Insufficient fund in account 2',
    'E0011': 'Receipt date less than 1 year',
    'E0012': 'Program period has closed or not ready yet',
    'E0013': 'Withdrawal on closed or dormant account',
    'E0014': 'Withdrawal must on dormant account',
    'E0015': 'Contributor age should at min 50 years old',
    'E0016': 'Withdrawal cooling off period',

};

@Pipe({
    name: 'errorCodePipe'
})
export class ErrorCodesPipe implements PipeTransform {
    transform(codes: string[]): string[] {
        if (!codes || !Array.isArray(codes)) {
            return [];
        }

        // Map each code to its description using the mapping
        return codes.map(code => descriptionMapping[code] || 'Unknown Code');
    }
}
