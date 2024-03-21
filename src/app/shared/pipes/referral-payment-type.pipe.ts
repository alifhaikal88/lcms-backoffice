import {Pipe, PipeTransform} from '@angular/core';
import {ReferralPaymentType} from "@app/shared/models/referral-payment-type.enum";

@Pipe({name: 'referralPaymentTypePipe'})
export class ReferralPaymentTypePipe implements PipeTransform {

    transform(value: ReferralPaymentType): any {
        if (!value) {
            return value;
        }

        switch (ReferralPaymentType[value.toString() as keyof typeof ReferralPaymentType]) {
            case ReferralPaymentType[ReferralPaymentType.DIVIDEND] : {
                return 'Dividend';
            }
            case ReferralPaymentType[ReferralPaymentType.KWDS] : {
                return 'KWDS';
            }
            case ReferralPaymentType[ReferralPaymentType.GOVERNMENT] : {
                return 'Hutang Kerajaan';
            }
            default: {

                return value;
            }
        }
    }
}
