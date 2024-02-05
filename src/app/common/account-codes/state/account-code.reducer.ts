import {Action, createReducer, on} from '@ngrx/store';
import {
    findAccountCodeByCodeSuccessAction,
    findAccountCodesSuccessAction,
    findPagedAccountCodesSuccessAction
} from '@app/common/account-codes/state/account-code.action';
import {AccountCodeState, initState} from '@app/common/account-codes/state/account-code.state';


const reducer = createReducer(
    initState,
    on(findPagedAccountCodesSuccessAction, (state, result) => {
        return {...state, accountCodeResult: result};
    }),
    on(findAccountCodeByCodeSuccessAction, (state, accountCode) => {
        return {...state, accountCode};
    }),
    on(findAccountCodesSuccessAction, (state, {accountCodes}) => {
        return {...state, accountCodes};
    }),
);

export function accountCodeReducer(state: AccountCodeState | undefined, action: Action) {
    return reducer(state, action);
}
