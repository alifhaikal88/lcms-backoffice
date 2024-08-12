import {Pipe, PipeTransform} from '@angular/core';
import {ContributionInstructionAction} from "@app/shared/models/contribution-instruction-action.enum";

@Pipe({name: 'contributionInstructionActionPipe'})
export class ContributionInstructionActionPipe implements PipeTransform {

    transform(value: ContributionInstructionAction): any {
        if (!value) {
            return value;
        }

        switch (ContributionInstructionAction[value.toString() as keyof typeof ContributionInstructionAction]) {
            case ContributionInstructionAction[ContributionInstructionAction.START] : {
                return 'Start';
            }
            case ContributionInstructionAction[ContributionInstructionAction.AMEND] : {
                return 'Amend';
            }
            case ContributionInstructionAction[ContributionInstructionAction.STOP] : {
                return 'Stop';
            }
            default: {

                return value;
            }
        }
    }
}
