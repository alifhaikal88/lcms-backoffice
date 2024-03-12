import {Pipe, PipeTransform} from '@angular/core';
import {ContributorAccountAllocation} from "@app/shared/models/contributor-account-allocation.enum";

@Pipe({name: 'contributorAccountAllocationPipe'})
export class ContributorAccountAllocationPipe implements PipeTransform {

    transform(value: ContributorAccountAllocation): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountAllocation[value.toString() as keyof typeof ContributorAccountAllocation]) {
            case ContributorAccountAllocation[ContributorAccountAllocation.FUND_0] : {
                return 'F-G';
            }
            case ContributorAccountAllocation[ContributorAccountAllocation.FUND_1] : {
                return 'F-1';
            }
            case ContributorAccountAllocation[ContributorAccountAllocation.FUND_2] : {
                return 'F-2';
            }
            default: {

                return value;
            }
        }
    }
}
