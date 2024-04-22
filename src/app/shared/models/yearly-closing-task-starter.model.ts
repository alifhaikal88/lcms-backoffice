import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";


export interface YearlyClosingTaskStarter {
    month: BusinessMonth;
    year: BusinessYear;
    description: string;
}


export const initYearlyClosingTaskStarter: YearlyClosingTaskStarter = {
    description: "", month: undefined  , year: undefined
};

