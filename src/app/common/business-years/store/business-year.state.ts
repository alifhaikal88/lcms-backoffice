import {
    BusinessYear,
    BusinessYearResult,
    initBusinessYear,
    initBusinessYearResult,
    initBusinessYears
} from '@app/shared/models/business-year.model';
import {BusinessMonth, initBusinessMonths} from "@app/shared/models/business-month.model";

export interface BusinessYearState {
    businessYearResult: BusinessYearResult;
    businessYear: BusinessYear;
    businessYearChoices: BusinessYear[];
    businessMonths: BusinessMonth[];
}

export const initState: BusinessYearState = {
    businessYearResult: initBusinessYearResult,
    businessYear: initBusinessYear,
    businessYearChoices: initBusinessYears,
    businessMonths: initBusinessMonths
};
