import {Pipe, PipeTransform} from '@angular/core';
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

@Pipe({name: 'contributionChannelCategoryPipe'})
export class ContributionChannelCategoryPipe implements PipeTransform {

    transform(value: ContributionChannelCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributionChannelCategory[value.toString() as keyof typeof ContributionChannelCategory]) {
            case ContributionChannelCategory[ContributionChannelCategory.MINDEF] : {
                return 'MINDEF';
            }
            case ContributionChannelCategory[ContributionChannelCategory.BANK] : {
                return 'Bank';
            }
            case ContributionChannelCategory[ContributionChannelCategory.AGENCY] : {
                return 'Agensi';
            }
            default: {

                return value;
            }
        }
    }
}
