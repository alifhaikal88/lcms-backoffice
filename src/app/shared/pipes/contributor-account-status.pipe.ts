import {Pipe, PipeTransform} from '@angular/core';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";

@Pipe({name: 'contributorAccountStatusPipe'})
export class ContributorAccountStatusPipe implements PipeTransform {

    transform(value: ContributorAccountStatus): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountStatus[value.toString() as keyof typeof ContributorAccountStatus]) {
            case ContributorAccountStatus[ContributorAccountStatus.OPENED] : {
                return 'Opened';
            }
            case ContributorAccountStatus[ContributorAccountStatus.SUSPENDED] : {
                return 'Opened';
            }
            case ContributorAccountStatus[ContributorAccountStatus.STOPPED] : {
                return 'Stopped';
            }
            case ContributorAccountStatus[ContributorAccountStatus.DORMANT] : {
                return 'Dormant';
            }
            case ContributorAccountStatus[ContributorAccountStatus.GAZETTED] : {
                return 'Gazetted';
            }
            case ContributorAccountStatus[ContributorAccountStatus.CLOSED] : {
                return 'Closed';
            }
            default: {

                return value;
            }
        }
    }
}
