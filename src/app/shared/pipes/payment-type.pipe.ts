import {Pipe, PipeTransform} from '@angular/core';
import {PaymentType} from '@app/shared/models/payment-type.enum';

@Pipe({name: 'paymentTypePipe'})
export class PaymentTypePipe implements PipeTransform {

    transform(value: PaymentType): any {
        if (!value) {
            return value;
        }

        switch (PaymentType[value.toString() as keyof typeof PaymentType]) {
            case PaymentType[PaymentType.KWDS] : {
                return 'KWDS';
            }
            case PaymentType[PaymentType.ATM101] : {
                return 'ATM101';
            }
            case PaymentType[PaymentType.DND] : {
                return 'DND';
            }
            case PaymentType[PaymentType.DIVIDEND] : {
                return 'DIVIDEND';
            }
            default: {

                return value;
            }
        }
    }
}
