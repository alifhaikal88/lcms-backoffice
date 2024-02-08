import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {contributionReducer} from "@app/deposit/contributions/state/contribution.reducer";
import {ContributionState} from "@app/deposit/contributions/state/contribution.state";
import {ContributionChannelState} from "@app/deposit/contribution-channels/state/contribution-channel.state";
import {contributionChannelReducer} from "@app/deposit/contribution-channels/state/contribution-channel.reducer";

export const FEATURE_NAME = 'deposit';
export const selectDepositModuleState = createFeatureSelector<DepositModuleState>(
    FEATURE_NAME
);

export interface DepositModuleState {
    contributionState: ContributionState
    contributionChannelState: ContributionChannelState
}

export const reducers: ActionReducerMap<DepositModuleState> = {
    contributionState: contributionReducer,
    contributionChannelState: contributionChannelReducer,
};


export interface State extends AppState {
    deposit: DepositModuleState;
}
