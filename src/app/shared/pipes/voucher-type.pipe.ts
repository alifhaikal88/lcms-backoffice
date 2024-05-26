import {Pipe, PipeTransform} from '@angular/core';
import {VoucherType} from '@app/shared/models/voucher-type.enum';

@Pipe({name: 'voucherTypePipe'})
export class VoucherTypePipe implements PipeTransform {

    transform(value: VoucherType): any {
        if (!value) {
            return value;
        }

        switch (VoucherType[value.toString() as keyof typeof VoucherType]) {
            case VoucherType[VoucherType.WITHDRAWAL] : {
                return 'WITHDRAWAL';
            }
            case VoucherType[VoucherType.PAYMENT] : {
                return 'PAYMENT';
            }
            case VoucherType[VoucherType.DIVIDEND] : {
                return 'DIVIDEND';
            }
            default: {

                return value;
            }
        }
    }
}
