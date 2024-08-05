import {Action, createReducer, on} from '@ngrx/store';
import {
    findAccountCodeByCodeSuccessAction,
    findPagedAccountCodesSuccessAction,
    lookupAccountCodesSuccessAction
} from '@app/common/account-codes/store/account-code.action';
import {AccountCodeState, initState} from '@app/common/account-codes/store/account-code.state';


const reducer = createReducer(
    initState,
    on(findPagedAccountCodesSuccessAction, (state, result) => {
        return {...state, accountCodeResult: result};
    }),
    on(findAccountCodeByCodeSuccessAction, (state, accountCode) => {
        return {...state, accountCode};
    }),
    on(lookupAccountCodesSuccessAction, (state, {choices}) => {
        return {...state, accountCodeChoices: choices};
    }),
);

export function accountCodeReducer(state: AccountCodeState | undefined, action: Action) {
    return reducer(state, action);
}
