import {Pipe, PipeTransform} from '@angular/core';
import {ContributionRevisionAction} from "@app/shared/models/contribution-revision-action.enum";

@Pipe({name: 'contributionRevisionActionPipe'})
export class ContributionRevisionActionPipe implements PipeTransform {

    transform(value: ContributionRevisionAction): any {
        if (!value) {
            return value;
        }

        switch (ContributionRevisionAction[value.toString() as keyof typeof ContributionRevisionAction]) {
            case ContributionRevisionAction[ContributionRevisionAction.START] : {
                return 'START';
            }
            case ContributionRevisionAction[ContributionRevisionAction.AMEND] : {
                return 'AMEND';
            }
            case ContributionRevisionAction[ContributionRevisionAction.STOP] : {
                return 'STOP';
            }
            default: {

                return value;
            }
        }
    }
}
