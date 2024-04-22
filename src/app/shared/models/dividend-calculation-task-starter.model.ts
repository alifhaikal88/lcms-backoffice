import {BusinessYear} from "@app/shared/models/business-year.model";


export interface DividendCalculationTaskStarter {
    year: BusinessYear;
    description: string;
}


export const initDividendCalculationTaskStarter: DividendCalculationTaskStarter = {
    description: "", year: undefined
};

