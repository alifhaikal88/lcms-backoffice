import {
    initDayResult,
    initDays,
    initDay,
    Day,
    DayResult
} from '@app/shared/models/day.model';

export interface DayState {
    dayResult: DayResult;
    days: Day[];
    day: Day;
}


export const initState: DayState = {
    day: initDay,
    days: initDays,
    dayResult: initDayResult,
};
