import {ContributorAccountJournalCategory} from "@app/shared/models/contributor-account-journal-category.enum";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";


export interface ContributorAccountJournalTaskStarter {
    month: BusinessMonth;
    year: BusinessYear;
    description: string;
    journalCategory: ContributorAccountJournalCategory;
}


export const initContributorAccountJournalTaskStarter: ContributorAccountJournalTaskStarter = {
    description: "", month: undefined  , year: undefined, journalCategory: undefined
};

