import {Pipe, PipeTransform} from '@angular/core';
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";

@Pipe({name: 'withdrawalSourcePipe'})
export class WithdrawalSourcePipe implements PipeTransform {

    transform(value: WithdrawalSource): any {
        if (!value) {
            return value;
        }

        switch (WithdrawalSource[value.toString() as keyof typeof WithdrawalSource]) {
            case WithdrawalSource[WithdrawalSource.MY_WIRA] : {
                return 'MyWIRA';
            }
            case WithdrawalSource[WithdrawalSource.MAIL] : {
                return 'Mail';
            }
            case WithdrawalSource[WithdrawalSource.WALK_IN] : {
                return 'Walk In';
            }
            default: {

                return value;
            }
        }
    }
}
