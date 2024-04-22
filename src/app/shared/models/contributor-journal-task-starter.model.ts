import {ContributorJournalCategory} from "@app/shared/models/contributor-journal-category.enum";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";


export interface ContributorJournalTaskStarter {
    month: BusinessMonth;
    year: BusinessYear;
    description: string;
    journalCategory: ContributorJournalCategory;
}


export const initContributorJournalTaskStarter: ContributorJournalTaskStarter = {
    description: "", month: undefined  , year: undefined, journalCategory: undefined
};

