import {Action, createReducer, on} from '@ngrx/store';
import {
    findDischargeCodeByCodeSuccessAction,
    findPagedDischargeCodesSuccessAction,
    lookupDischargeCodesSuccessAction
} from '@app/withdrawal/discharge-codes/store/discharge-code.action';
import {DischargeCodeState, initState} from '@app/withdrawal/discharge-codes/store/discharge-code.state';


const reducer = createReducer(
    initState,
    on(findPagedDischargeCodesSuccessAction, (state, result) => {
        return {...state, dischargeCodeResult: result};
    }),
    on(findDischargeCodeByCodeSuccessAction, (state, dischargeCode) => {
        return {...state, dischargeCode: dischargeCode};
    }),
    on(lookupDischargeCodesSuccessAction, (state, {choices}) => {
        return {...state, dischargeCodeChoices: choices};
    }),
);

export function dischargeCodeReducer(state: DischargeCodeState | undefined, action: Action) {
    return reducer(state, action);
}
