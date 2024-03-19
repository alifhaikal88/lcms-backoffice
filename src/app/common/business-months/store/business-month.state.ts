import {
    BusinessMonth,
    BusinessMonthResult,
    initBusinessMonth,
    initBusinessMonthResult,
    initBusinessMonths
} from '@app/shared/models/business-month.model';

export interface BusinessMonthState {
    businessMonthResult: BusinessMonthResult;
    businessMonthChoices: BusinessMonth[];
    businessMonth: BusinessMonth;
}

export const initState: BusinessMonthState = {
    businessMonth: initBusinessMonth,
    businessMonthChoices: initBusinessMonths,
    businessMonthResult: initBusinessMonthResult,
};
