import {Pipe, PipeTransform} from '@angular/core';
import {ReferralPaymentType} from "@app/shared/models/referral-payment-type.enum";

@Pipe({name: 'referralPaymentTypePipe'})
export class ReferralPaymentTypePipe implements PipeTransform {

    transform(value: ReferralPaymentType): any {
        if (!value) {
            return value;
        }

        switch (ReferralPaymentType[value.toString() as keyof typeof ReferralPaymentType]) {
            case ReferralPaymentType[ReferralPaymentType.DND] : {
                return 'DND';
            }
            case ReferralPaymentType[ReferralPaymentType.REFUND] : {
                return 'REFUND';
            }
            default: {

                return value;
            }
        }
    }
}
