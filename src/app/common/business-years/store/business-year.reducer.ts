import {Action, createReducer, on} from '@ngrx/store';
import {
    findBusinessMonthsSuccessAction,
    findBusinessYearByCodeSuccessAction,
    findPagedBusinessYearsSuccessAction,
    lookupBusinessYearsSuccessAction
} from '@app/common/business-years/store/business-year.action';
import {BusinessYearState, initState} from '@app/common/business-years/store/business-year.state';


const reducer = createReducer(
    initState,
    on(findPagedBusinessYearsSuccessAction, (state, result) => {
        return {...state, businessYearResult: result};
    }),
    on(findBusinessYearByCodeSuccessAction, (state, businessYear) => {
        return {...state, businessYear: businessYear};
    }),
    on(lookupBusinessYearsSuccessAction, (state, {choices}) => {
        return {...state, businessYearChoices: choices};
    }),
    on(findBusinessMonthsSuccessAction, (state, {months}) => {
        return {...state, businessMonths: months};
    }),
);

export function businessYearReducer(state: BusinessYearState | undefined, action: Action) {
    return reducer(state, action);
}
