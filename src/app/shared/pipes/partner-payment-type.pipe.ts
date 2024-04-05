import {Pipe, PipeTransform} from '@angular/core';
import {PartnerPaymentType} from "@app/shared/models/partner-payment-type.enum";

@Pipe({name: 'partnerPaymentTypePipe'})
export class PartnerPaymentTypePipe implements PipeTransform {

    transform(value: PartnerPaymentType): any {
        if (!value) {
            return value;
        }

        switch (PartnerPaymentType[value.toString() as keyof typeof PartnerPaymentType]) {
            case PartnerPaymentType[PartnerPaymentType.KWDS] : {
                return 'KWDS';
            }
            case PartnerPaymentType[PartnerPaymentType.ATM101] : {
                return 'ATM101';
            }
            default: {

                return value;
            }
        }
    }
}
