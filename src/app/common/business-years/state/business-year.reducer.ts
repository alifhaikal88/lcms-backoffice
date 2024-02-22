import {Action, createReducer, on} from '@ngrx/store';
import {
    findBusinessYearByCodeSuccessAction,
    findPagedBusinessYearsSuccessAction,
    lookupBusinessYearsSuccessAction
} from '@app/common/business-years/state/business-year.action';
import {BusinessYearState, initState} from '@app/common/business-years/state/business-year.state';


const reducer = createReducer(
    initState,
    on(findPagedBusinessYearsSuccessAction, (state, result) => {
        return {...state, businessYearResult: result};
    }),
    on(findBusinessYearByCodeSuccessAction, (state, businessYear) => {
        return {...state, businessYear};
    }),
    on(lookupBusinessYearsSuccessAction, (state, {choices}) => {
        return {...state, choices: choices};
    }),
);

export function businessYearReducer(state: BusinessYearState | undefined, action: Action) {
    return reducer(state, action);
}
