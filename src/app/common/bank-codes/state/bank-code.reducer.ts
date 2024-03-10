import {Action, createReducer, on} from '@ngrx/store';
import {
    findBankCodeByCodeSuccessAction,
    findPagedBankCodesSuccessAction,
    lookupBankCodesSuccessAction
} from '@app/common/bank-codes/state/bank-code.action';
import {BankCodeState, initState} from '@app/common/bank-codes/state/bank-code.state';


const reducer = createReducer(
    initState,
    on(findPagedBankCodesSuccessAction, (state, result) => {
        return {...state, bankCodeResult: result};
    }),
    on(findBankCodeByCodeSuccessAction, (state, bankCode) => {
        return {...state, bankCode};
    }),
    on(lookupBankCodesSuccessAction, (state, {choices}) => {
        return {...state, bankCodeChoices: choices};
    }),
);

export function bankCodeReducer(state: BankCodeState | undefined, action: Action) {
    return reducer(state, action);
}
