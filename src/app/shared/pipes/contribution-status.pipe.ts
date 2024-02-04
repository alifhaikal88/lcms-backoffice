import {Pipe, PipeTransform} from '@angular/core';
import {ContributionStatus} from "@app/shared/models/contribution-status.enum";

@Pipe({name: 'contributionStatusPipe'})
export class ContributionStatusPipe implements PipeTransform {

    transform(value: ContributionStatus): any {
        if (!value) {
            return value;
        }

        switch (ContributionStatus[value.toString() as keyof typeof ContributionStatus]) {
            case ContributionStatus[ContributionStatus.RECEIVED] : {
                return 'Received';
            }
            case ContributionStatus[ContributionStatus.ACCEPTED] : {
                return 'Accepted';
            }
            case ContributionStatus[ContributionStatus.REJECTED] : {
                return 'Rejected';
            }
            case ContributionStatus[ContributionStatus.QUARANTINED] : {
                return 'Quarantined';
            }
            case ContributionStatus[ContributionStatus.CANCELLED] : {
                return 'Cancelled';
            }
            case ContributionStatus[ContributionStatus.ADJUSTED] : {
                return 'Adjusted';
            }
            case ContributionStatus[ContributionStatus.CHECKED] : {
                return 'Checked';
            }
            case ContributionStatus[ContributionStatus.VERIFIED] : {
                return 'Verified';
            }
            case ContributionStatus[ContributionStatus.SUSPENDED] : {
                return 'Suspended';
            }
            case ContributionStatus[ContributionStatus.REFUNDED] : {
                return 'Refunded';
            }
            default: {

                return value;
            }
        }
    }
}
