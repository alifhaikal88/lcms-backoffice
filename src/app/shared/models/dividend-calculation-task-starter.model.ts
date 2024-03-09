import {BusinessYear} from "@app/shared/models/business-year.model";


export interface DividendCalculationTaskStarter {
    year: BusinessYear;
    description: string;
}


export const initContributionJournalDrafter: DividendCalculationTaskStarter = {
    description: "", year: undefined
};

