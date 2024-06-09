import {Pipe, PipeTransform} from '@angular/core';
import {ContributorAccountJournalCategory} from "@app/shared/models/contributor-account-journal-category.enum";

@Pipe({name: 'contributorAccountJournalCategoryPipe'})
export class ContributorAccountJournalCategoryPipe implements PipeTransform {

    transform(value: ContributorAccountJournalCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountJournalCategory[value.toString() as keyof typeof ContributorAccountJournalCategory]) {
            case ContributorAccountJournalCategory[ContributorAccountJournalCategory.CONTRIBUTION] : {
                return 'Contribution';
            }
            case ContributorAccountJournalCategory[ContributorAccountJournalCategory.ADJUSTMENT] : {
                return 'Adjustment';
            }
            case ContributorAccountJournalCategory[ContributorAccountJournalCategory.DIVIDEND] : {
                return 'Dividend';
            }
            default: {

                return value;
            }
        }
    }
}
