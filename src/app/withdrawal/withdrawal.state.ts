import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {HajjWithdrawalState} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state";
import {hajjWithdrawalReducer} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.reducer";

export const FEATURE_NAME = 'withdrawal';
export const selectWithdrawalModuleState = createFeatureSelector<WithdrawalModuleState>(
    FEATURE_NAME
);

export interface WithdrawalModuleState {
    hajjWithdrawalState: HajjWithdrawalState;
}

export const reducers: ActionReducerMap<WithdrawalModuleState> = {
    hajjWithdrawalState: hajjWithdrawalReducer,
};

export interface State extends AppState {
    withdrawal: WithdrawalModuleState;
}
