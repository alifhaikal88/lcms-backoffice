import {Action, createReducer, on} from '@ngrx/store';
import {initState, WithdrawalState} from "@app/withdrawal/withdrawals/state/withdrawal.state";
import {
    findPagedWithdrawalsSuccessAction,
    findWithdrawalByIdSuccessAction,
    findWithdrawalByUuidSuccessAction,
    lookupWithdrawalsSuccessAction
} from "@app/withdrawal/withdrawals/state/withdrawal.action";


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalsSuccessAction, (state, result) => {
        return {...state, withdrawalResult: result};
    }),
    on(findWithdrawalByIdSuccessAction, (state, withdrawal) => {
        return {...state, withdrawal: {...withdrawal}};
    }),
    on(findWithdrawalByUuidSuccessAction, (state, withdrawal) => {
        return {...state, withdrawal: {...withdrawal}};
    }),
    on(lookupWithdrawalsSuccessAction, (state, {choices}) => {
        return {...state, withdrawalChoices: choices};
    }),
);

export function withdrawalReducer(state: WithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
