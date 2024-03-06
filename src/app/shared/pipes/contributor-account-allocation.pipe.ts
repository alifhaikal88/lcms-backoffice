import {Pipe, PipeTransform} from '@angular/core';
import {ContributorAccountAllocation} from "@app/shared/models/contributor-account-allocation.enum";

@Pipe({name: 'contributorAccountAllocationPipe'})
export class ContributorAccountAllocationPipe implements PipeTransform {

    transform(value: ContributorAccountAllocation): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountAllocation[value.toString() as keyof typeof ContributorAccountAllocation]) {
            case ContributorAccountAllocation[ContributorAccountAllocation.ACCOUNT_0] : {
                return 'AC-G';
            }
            case ContributorAccountAllocation[ContributorAccountAllocation.ACCOUNT_1] : {
                return 'AC-1';
            }
            case ContributorAccountAllocation[ContributorAccountAllocation.ACCOUNT_2] : {
                return 'AC-2';
            }
            default: {

                return value;
            }
        }
    }
}
