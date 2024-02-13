import {ContributorJournalCategory} from "@app/shared/models/contributor-journal-category.enum";


export interface ContributorJournalDrafter {
    month: number;
    year: number;
    description: string;
    journalCategory: ContributorJournalCategory;
}


export const initContributionJournalDrafter: ContributorJournalDrafter = {
    description: "", month: 0, year: 0, journalCategory: undefined
};

