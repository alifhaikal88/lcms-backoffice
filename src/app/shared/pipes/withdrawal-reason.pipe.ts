import {Pipe, PipeTransform} from '@angular/core';
import {WithdrawalReason} from "@app/shared/models/withdrawal-reason.enum";

@Pipe({name: 'withdrawalReasonPipe'})
export class WithdrawalReasonPipe implements PipeTransform {

    transform(value: WithdrawalReason): any {
        if (!value) {
            return value;
        }

        switch (WithdrawalReason[value.toString() as keyof typeof WithdrawalReason]) {
            case WithdrawalReason[WithdrawalReason.BELI_DAN_BINA] : {
                return 'Beli Tanah dan Bina Rumah';
            }
            case WithdrawalReason[WithdrawalReason.BELI_DARI_PEMAJU] : {
                return 'Beli Rumah dari Pemaju';
            }
            case WithdrawalReason[WithdrawalReason.BELI_DARI_INDIVIDU] : {
                return 'Beli Rumah dari Individu';
            }
            default: {

                return value;
            }
        }
    }
}
