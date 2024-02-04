import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {contributionReducer} from "@app/receivable/contributions/state/contribution.reducer";
import {ContributionState} from "@app/receivable/contributions/state/contribution.state";
import {ContributionChannelState} from "@app/receivable/contribution-channels/state/contribution-channel.state";
import {contributionChannelReducer} from "@app/receivable/contribution-channels/state/contribution-channel.reducer";

export const FEATURE_NAME = 'receivable';
export const selectReceivableModuleState = createFeatureSelector<ReceivableModuleState>(
    FEATURE_NAME
);

export interface ReceivableModuleState {
    contributionState: ContributionState
    contributionChannelState: ContributionChannelState
}

export const reducers: ActionReducerMap<ReceivableModuleState> = {
    contributionState: contributionReducer,
    contributionChannelState: contributionChannelReducer,
};


export interface State extends AppState {
    receivable: ReceivableModuleState;
}
