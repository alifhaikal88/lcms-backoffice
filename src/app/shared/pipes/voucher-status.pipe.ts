import {Pipe, PipeTransform} from '@angular/core';
import {VoucherStatus} from '@app/shared/models/voucher-status.enum';

@Pipe({name: 'voucherStatusPipe'})
export class VoucherStatusPipe implements PipeTransform {

    transform(value: VoucherStatus): any {
        if (!value) {
            return value;
        }

        switch (VoucherStatus[value.toString() as keyof typeof VoucherStatus]) {
            case VoucherStatus[VoucherStatus.PREPARED] : {
                return 'PREPARED';
            }
            case VoucherStatus[VoucherStatus.GENERATED] : {
                return 'GENERATED';
            }
            case VoucherStatus[VoucherStatus.PAID] : {
                return 'PAID';
            }
            case VoucherStatus[VoucherStatus.REPLACED] : {
                return 'REPLACED';
            }
            case VoucherStatus[VoucherStatus.CANCELLED] : {
                return 'CANCELLED';
            }
            case VoucherStatus[VoucherStatus.DORMANT] : {
                return 'DORMANT';
            }
            case VoucherStatus[VoucherStatus.GAZETTED] : {
                return 'GAZETTED';
            }
            default: {

                return value;
            }
        }
    }
}
