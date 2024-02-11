import {
    initDayResult,
    initDays,
    initDay,
    Day,
    DayResult
} from '@app/shared/models/day.model';

export interface DayState {
    month: number;
    year: number;
    dayResult: DayResult;
    days: Day[];
    day: Day;
}


export const initState: DayState = {
    month: 0,
    year: 0,
    day: initDay,
    days: initDays,
    dayResult: initDayResult,
};
