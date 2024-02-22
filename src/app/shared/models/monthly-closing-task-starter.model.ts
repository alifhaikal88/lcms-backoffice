import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";


export interface MonthlyClosingTaskStarter {
    month: BusinessMonth;
    year: BusinessYear;
    description: string;
}


export const initContributionJournalDrafter: MonthlyClosingTaskStarter = {
    description: "", month: undefined  , year: undefined
};

