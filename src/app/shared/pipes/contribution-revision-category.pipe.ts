import {Pipe, PipeTransform} from '@angular/core';
import {ContributionRevisionCategory} from "@app/shared/models/contribution-revision-category.enum";

@Pipe({name: 'contributionRevisionCategoryPipe'})
export class ContributionRevisionCategoryPipe implements PipeTransform {

    transform(value: ContributionRevisionCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributionRevisionCategory[value.toString() as keyof typeof ContributionRevisionCategory]) {
            case ContributionRevisionCategory[ContributionRevisionCategory.VOLUNTARY] : {
                return 'VOLUNTARY';
            }
            case ContributionRevisionCategory[ContributionRevisionCategory.TCA] : {
                return 'TCA';
            }
            default: {

                return value;
            }
        }
    }
}
