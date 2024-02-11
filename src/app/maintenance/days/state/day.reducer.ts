import {Action, createReducer, on} from '@ngrx/store';
import {
    findDayByCodeSuccessAction,
    findDaysSuccessAction,
} from "@app/maintenance/days/state/day.action";
import {DayState, initState} from "@app/maintenance/days/state/day.state";


const reducer = createReducer(
    initState,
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
