import {Pipe, PipeTransform} from '@angular/core';
import {BankruptcyStatus} from "@app/shared/models/bankruptcy-status.enum";

@Pipe({name: 'bankruptcyStatusPipe'})
export class BankruptcyStatusPipe implements PipeTransform {

    transform(value: BankruptcyStatus): any {
        if (!value) {
            return value;
        }

        switch (BankruptcyStatus[value.toString() as keyof typeof BankruptcyStatus]) {
            case BankruptcyStatus[BankruptcyStatus.NOT_BANKRUPT] : {
                return 'Not Bankrupt';
            }
            case BankruptcyStatus[BankruptcyStatus.ACTIVE] : {
                return 'Active';
            }
            case BankruptcyStatus[BankruptcyStatus.DISCHARGED] : {
                return 'Discharged';
            }
            default: {

                return value;
            }
        }
    }
}
