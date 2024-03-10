import {Pipe, PipeTransform} from '@angular/core';
import {PaymentMethod} from "@app/shared/models/payment-method.enum";

@Pipe({name: 'paymentMethodPipe'})
export class PaymentMethodPipe implements PipeTransform {

    transform(value: PaymentMethod): any {
        if (!value) {
            return value;
        }

        switch (PaymentMethod[value.toString() as keyof typeof PaymentMethod]) {
            case PaymentMethod[PaymentMethod.EFT] : {
                return 'EFT';
            }
            case PaymentMethod[PaymentMethod.CHEQUE] : {
                return 'CHEQUE';
            }
            default: {

                return value;
            }
        }
    }
}
