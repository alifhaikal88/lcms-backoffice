import {Action, createReducer, on} from '@ngrx/store';
import {
    findDayByCodeSuccessAction, findDaysAction,
    findDaysSuccessAction,
} from "@app/maintenance/days/state/day.action";
import {DayState, initState} from "@app/maintenance/days/state/day.state";


const reducer = createReducer(
    initState,
    on(findDaysAction, (state, action) => {
        return {...state, month: action.month, year: action.year};
    }),
    on(findDaysSuccessAction, (state, {days}) => {
        return {...state, days: days};
    }),
    on(findDayByCodeSuccessAction, (state, day) => {
        return {...state, day};
    }),
    on(findDaysSuccessAction, (state, {days}) => {
        return {...state, days};
    }),
);

export function dayReducer(state: DayState | undefined, action: Action) {
    return reducer(state, action);
}
