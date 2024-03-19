import {Action, createReducer, on} from '@ngrx/store';
import {
    findBusinessDayByUuidSuccessAction,
    findBusinessDaysAction,
    findBusinessDaysSuccessAction,
} from "@app/maintenance/business-days/store/business-day.action";
import {BusinessDayState, initState} from "@app/maintenance/business-days/store/business-day.state";


const reducer = createReducer(
    initState,
    on(findBusinessDaysAction, (state, action) => {
        return {...state, month: action.month, year: action.year};
    }),
    on(findBusinessDaysSuccessAction, (state, {days}) => {
        return {...state, businessDays: days};
    }),
    on(findBusinessDayByUuidSuccessAction, (state, day) => {
        return {...state, businessDay: day};
    }),
);

export function businessDayReducer(state: BusinessDayState | undefined, action: Action) {
    return reducer(state, action);
}
