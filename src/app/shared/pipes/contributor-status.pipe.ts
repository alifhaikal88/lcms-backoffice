import {Pipe, PipeTransform} from '@angular/core';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";

@Pipe({name: 'contributorStatusPipe'})
export class ContributorStatusPipe implements PipeTransform {

    transform(value: ContributorStatus): any {
        if (!value) {
            return value;
        }

        switch (ContributorStatus[value.toString() as keyof typeof ContributorStatus]) {
            case ContributorStatus[ContributorStatus.INACTIVE] : {
                return 'Inactive';
            }
            case ContributorStatus[ContributorStatus.ACTIVE] : {
                return 'Active';
            }
            case ContributorStatus[ContributorStatus.DORMANT] : {
                return 'Dormant';
            }
            default: {

                return value;
            }
        }
    }
}
