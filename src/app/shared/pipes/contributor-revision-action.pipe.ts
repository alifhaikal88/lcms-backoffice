import {Pipe, PipeTransform} from '@angular/core';
import {ContributorRevisionAction} from "@app/shared/models/contributor-revision-action.enum";

// @Deprecated
@Pipe({name: 'contributorRevisionActionPipe'})
export class ContributorRevisionActionPipe implements PipeTransform {

    transform(value: ContributorRevisionAction): any {
        if (!value) {
            return value;
        }

        switch (ContributorRevisionAction[value.toString() as keyof typeof ContributorRevisionAction]) {
            case ContributorRevisionAction[ContributorRevisionAction.START] : {
                return 'START';
            }
            case ContributorRevisionAction[ContributorRevisionAction.AMEND] : {
                return 'AMEND';
            }
            case ContributorRevisionAction[ContributorRevisionAction.STOP] : {
                return 'STOP';
            }
            default: {

                return value;
            }
        }
    }
}
