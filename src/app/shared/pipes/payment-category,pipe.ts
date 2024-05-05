import {Pipe, PipeTransform} from '@angular/core';
import {PaymentCategory} from '@app/shared/models/payment-category.enum';

@Pipe({name: 'paymentCategoryPipe'})
export class PaymentCategoryPipe implements PipeTransform {

    transform(value: PaymentCategory): any {
        if (!value) {
            return value;
        }

        switch (PaymentCategory[value.toString() as keyof typeof PaymentCategory]) {
            case PaymentCategory[PaymentCategory.REFERRAL] : {
                return 'REFERRAL';
            }
            case PaymentCategory[PaymentCategory.PARTNER] : {
                return 'PARTNER';
            }
            default: {

                return value;
            }
        }
    }
}
