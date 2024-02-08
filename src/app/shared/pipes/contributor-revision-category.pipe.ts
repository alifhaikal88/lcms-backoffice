import {Pipe, PipeTransform} from '@angular/core';
import {ContributorRevisionCategory} from "@app/shared/models/contributor-revision-category.enum";

@Pipe({name: 'contributorRevisionCategoryPipe'})
export class ContributorRevisionCategoryPipe implements PipeTransform {

    transform(value: ContributorRevisionCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributorRevisionCategory[value.toString() as keyof typeof ContributorRevisionCategory]) {
            case ContributorRevisionCategory[ContributorRevisionCategory.VOLUNTARY] : {
                return 'VOLUNTARY';
            }
            case ContributorRevisionCategory[ContributorRevisionCategory.TCA] : {
                return 'TCA';
            }
            default: {

                return value;
            }
        }
    }
}
