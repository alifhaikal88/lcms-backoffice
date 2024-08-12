import {Pipe, PipeTransform} from '@angular/core';
import {ContributionInstructionType} from "@app/shared/models/contribution-instruction-type.enum";

@Pipe({name: 'contributionInstructionTypePipe'})
export class ContributionInstructionTypePipe implements PipeTransform {

    transform(value: ContributionInstructionType): any {
        if (!value) {
            return value;
        }

        switch (ContributionInstructionType[value.toString() as keyof typeof ContributionInstructionType]) {
            case ContributionInstructionType[ContributionInstructionType.MONTHLY] : {
                return 'Monthly';
            }
            case ContributionInstructionType[ContributionInstructionType.TCA] : {
                return 'TCA';
            }
            case ContributionInstructionType[ContributionInstructionType.VOLUNTARY] : {
                return 'Voluntary';
            }
            default: {

                return value;
            }
        }
    }
}
