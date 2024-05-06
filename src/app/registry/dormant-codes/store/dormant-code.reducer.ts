import {Action, createReducer, on} from '@ngrx/store';
import {
    findDormantCodeByCodeSuccessAction,
    findPagedDormantCodesSuccessAction,
    lookupDormantCodesSuccessAction
} from '@app/registry/dormant-codes/store/dormant-code.action';
import {DormantCodeState, initState} from '@app/registry/dormant-codes/store/dormant-code.state';


const reducer = createReducer(
    initState,
    on(findPagedDormantCodesSuccessAction, (state, result) => {
        return {...state, dormantCodeResult: result};
    }),
    on(lookupDormantCodesSuccessAction, (state, {dormantCodes}) => {
        return {...state, dormantCodes};
    }),
    on(findDormantCodeByCodeSuccessAction, (state, dormantCode) => {
        return {...state, dormantCode};
    }),
);

export function dormantCodeReducer(state: DormantCodeState | undefined, action: Action) {
    return reducer(state, action);
}
