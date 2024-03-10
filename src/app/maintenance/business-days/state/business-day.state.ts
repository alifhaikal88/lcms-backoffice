import {
    BusinessDay,
    BusinessDayResult,
    initBusinessDay,
    initBusinessDayResult,
    initBusinessDays
} from '@app/shared/models/business-day.model';

export interface BusinessDayState {
    month: number;
    year: number;
    businessDayResult: BusinessDayResult;
    businessDays: BusinessDay[];
    businessDay: BusinessDay;
}


export const initState: BusinessDayState = {
    month: 0,
    year: 0,
    businessDay: initBusinessDay,
    businessDays: initBusinessDays,
    businessDayResult: initBusinessDayResult,
};
