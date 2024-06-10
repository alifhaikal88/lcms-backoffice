import {Pipe, PipeTransform} from '@angular/core';
import {ContributorAccountRolloverCategory} from "@app/shared/models/contributor-account-rollover-category.enum";

@Pipe({name: 'contributorAccountRolloverCategoryPipe'})
export class ContributorAccountRolloverCategoryPipe implements PipeTransform {

    transform(value: ContributorAccountRolloverCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountRolloverCategory[value.toString() as keyof typeof ContributorAccountRolloverCategory]) {
            case ContributorAccountRolloverCategory[ContributorAccountRolloverCategory.INTERNAL] : {
                return 'Internal';
            }
            case ContributorAccountRolloverCategory[ContributorAccountRolloverCategory.EXTERNAL] : {
                return 'External';
            }
            default: {

                return value;
            }
        }
    }
}
