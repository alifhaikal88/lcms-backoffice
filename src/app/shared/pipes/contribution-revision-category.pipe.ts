import {Pipe, PipeTransform} from '@angular/core';
import {ContributionRevisionType} from "@app/shared/models/contribution-revision-type.enum";

@Pipe({name: 'contributionRevisionCategoryPipe'})
export class ContributionRevisionCategoryPipe implements PipeTransform {

    transform(value: ContributionRevisionType): any {
        if (!value) {
            return value;
        }

        switch (ContributionRevisionType[value.toString() as keyof typeof ContributionRevisionType]) {
            case ContributionRevisionType[ContributionRevisionType.VOLUNTARY] : {
                return 'VOLUNTARY';
            }
            case ContributionRevisionType[ContributionRevisionType.TCA] : {
                return 'TCA';
            }
            default: {

                return value;
            }
        }
    }
}
