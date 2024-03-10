import {Action, createReducer, on} from '@ngrx/store';
import {
    findBusinessMonthByCodeSuccessAction,
    findPagedBusinessMonthsSuccessAction,
    lookupBusinessMonthsSuccessAction
} from '@app/common/business-months/state/business-month.action';
import {BusinessMonthState, initState} from '@app/common/business-months/state/business-month.state';


const reducer = createReducer(
    initState,
    on(findPagedBusinessMonthsSuccessAction, (state, result) => {
        return {...state, businessMonthResult: result};
    }),
    on(findBusinessMonthByCodeSuccessAction, (state, businessMonth) => {
        return {...state, businessMonth: businessMonth};
    }),
    on(lookupBusinessMonthsSuccessAction, (state, {choices}) => {
        return {...state, businessMonthChoices: choices};
    }),
);

export function businessMonthReducer(state: BusinessMonthState | undefined, action: Action) {
    return reducer(state, action);
}
