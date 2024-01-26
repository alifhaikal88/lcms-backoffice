import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';

export const FEATURE_NAME = 'withdrawal';
export const selectWithdrawalModuleState = createFeatureSelector<WithdrawalModuleState>(
    FEATURE_NAME
);

export const reducers: ActionReducerMap<WithdrawalModuleState> = {
};

export interface WithdrawalModuleState {
}

export interface State extends AppState {
    withdrawal: WithdrawalModuleState;
}
