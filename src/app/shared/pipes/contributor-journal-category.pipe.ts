import {Pipe, PipeTransform} from '@angular/core';
import {ContributorJournalCategory} from "@app/shared/models/contributor-journal-category.enum";

@Pipe({name: 'contributorJournalCategoryPipe'})
export class ContributorJournalCategoryPipe implements PipeTransform {

    transform(value: ContributorJournalCategory): any {
        if (!value) {
            return value;
        }

        switch (ContributorJournalCategory[value.toString() as keyof typeof ContributorJournalCategory]) {
            case ContributorJournalCategory[ContributorJournalCategory.CONTRIBUTION] : {
                return 'Contribution';
            }
            case ContributorJournalCategory[ContributorJournalCategory.ADJUSTMENT] : {
                return 'Adjustment';
            }
            case ContributorJournalCategory[ContributorJournalCategory.DIVIDEND] : {
                return 'Dividend';
            }
            default: {

                return value;
            }
        }
    }
}
