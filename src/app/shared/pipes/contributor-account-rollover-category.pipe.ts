import {Pipe, PipeTransform} from '@angular/core';
import {ContributorAccountRolloverCategory} from "@app/shared/models/contributor-account-rollover-category.enum";

@Pipe({name: 'contributorAccountRolloverCategoryPipe'})
export class ContributorAccountRolloverCategoryPipe implements PipeTransform {

    transform(value: ContributorAccountRolloverCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountRolloverCategory[value.toString() as keyof typeof ContributorAccountRolloverCategory]) {
            case ContributorAccountRolloverCategory[ContributorAccountRolloverCategory.DORMANT_ACCOUNT] : {
                return 'Dormant';
            }
            case ContributorAccountRolloverCategory[ContributorAccountRolloverCategory.CLOSING_ACCOUNT] : {
                return 'Closing';
            }
            default: {

                return value;
            }
        }
    }
}
