import {Pipe, PipeTransform} from '@angular/core';
import {PaymentType} from "@app/shared/models/payment-type.enum";

@Pipe({name: 'paymentTypePipe'})
export class PaymentTypePipe implements PipeTransform {

    transform(value: PaymentType): any {
        if (!value) {
            return value;
        }

        switch (PaymentType[value.toString() as keyof typeof PaymentType]) {
            case PaymentType[PaymentType.IN_SERVICE] : {
                return 'IN SERVICE';
            }
            case PaymentType[PaymentType.END_OF_SERVICE] : {
                return 'END OF SERVICE';
            }
            default: {

                return value;
            }
        }
    }
}
