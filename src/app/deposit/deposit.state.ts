import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {contributionReducer} from "@app/deposit/contributions/state/contribution.reducer";
import {ContributionState} from "@app/deposit/contributions/state/contribution.state";
import {ContributionChannelState} from "@app/deposit/contribution-channels/state/contribution-channel.state";
import {contributionChannelReducer} from "@app/deposit/contribution-channels/state/contribution-channel.reducer";
import {
    ContributionChannelProcessorState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {
    contributionChannelProcessorReducer
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.reducer";
import {
    ContributionVerificationState
} from "@app/deposit/contribution-verifications/store/contributor-verification.state";
import {
    contributionVerificationReducer
} from "@app/deposit/contribution-verifications/store/contributor-verification.reducer";

export const FEATURE_NAME = 'deposit';
export const selectDepositModuleState = createFeatureSelector<DepositModuleState>(
    FEATURE_NAME
);

export interface DepositModuleState {
    contributionState: ContributionState;
    contributionChannelState: ContributionChannelState;
    contributionChannelProcessorState: ContributionChannelProcessorState;
    contributionVerificationState: ContributionVerificationState;
}

export const reducers: ActionReducerMap<DepositModuleState> = {
    contributionState: contributionReducer,
    contributionChannelProcessorState:contributionChannelProcessorReducer,
    contributionChannelState: contributionChannelReducer,
    contributionVerificationState:contributionVerificationReducer,
};


export interface State extends AppState {
    deposit: DepositModuleState;
}
