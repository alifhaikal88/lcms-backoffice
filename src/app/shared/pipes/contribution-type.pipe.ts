import {Pipe, PipeTransform} from '@angular/core';
import {ContributionType} from "@app/shared/models/contribution-type.enum";

@Pipe({name: 'contributionTypePipe'})
export class ContributionTypePipe implements PipeTransform {

    transform(value: ContributionType): any {
        if (!value) {
            return value;
        }

        switch (ContributionType[value.toString() as keyof typeof ContributionType]) {
            case ContributionType[ContributionType.DIVIDEND] : {
                return 'Adjustment';
                break;
            }
            case ContributionType[ContributionType.WITHDRAWAL] : {
                return 'Withdrawal';
                break;
            }
            case ContributionType[ContributionType.ADJUSTMENT] : {
                return 'Adjustment';
                break;
            }
            case ContributionType[ContributionType.OPENING_BALANCE] : {
                return 'Opening Balance';
            }
            case ContributionType[ContributionType.CONTRIBUTION] : {
                return 'Contribution';
            }
            default: {

                return value;
            }
        }
    }
}
