import {Action, createReducer, on} from '@ngrx/store';
import {
    findBankCodeByCodeSuccessAction,
    findBankCodesSuccessAction,
    findPagedBankCodesSuccessAction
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
    on(findBankCodesSuccessAction, (state, {bankCodes}) => {
        return {...state, bankCodes};
    }),
);

export function bankCodeReducer(state: BankCodeState | undefined, action: Action) {
    return reducer(state, action);
}
