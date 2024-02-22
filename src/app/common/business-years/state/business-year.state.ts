import {
    BusinessYear,
    BusinessYearResult,
    initBusinessYear,
    initBusinessYearResult,
    initBusinessYears
} from '@app/shared/models/business-year.model';

export interface BusinessYearState {
    businessYearResult: BusinessYearResult;
    businessYearChoices: BusinessYear[];
    businessYear: BusinessYear;
}

export const initState: BusinessYearState = {
    businessYear: initBusinessYear,
    businessYearChoices: initBusinessYears,
    businessYearResult: initBusinessYearResult,
};
