import {Pipe, PipeTransform} from '@angular/core';
import {ReferralType} from "@app/shared/models/referral-type.enum";

@Pipe({name: 'referralTypePipe'})
export class ReferralTypePipe implements PipeTransform {

    transform(value: ReferralType): any {
        if (!value) {
            return value;
        }

        switch (ReferralType[value.toString() as keyof typeof ReferralType]) {
            case ReferralType[ReferralType.DIVIDEND] : {
                return 'Dividend';
            }
            case ReferralType[ReferralType.KWDS] : {
                return 'KWDS';
            }
            case ReferralType[ReferralType.GOVERNMENT] : {
                return 'Hutang Kerajaan';
            }
            default: {

                return value;
            }
        }
    }
}
