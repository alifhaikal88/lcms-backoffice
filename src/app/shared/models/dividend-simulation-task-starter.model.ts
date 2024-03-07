import {BusinessYear} from "@app/shared/models/business-year.model";


export interface DividendSimulationTaskStarter {
    year: BusinessYear;
    description: string;
}


export const initContributionJournalDrafter: DividendSimulationTaskStarter = {
    description: "", year: undefined
};

