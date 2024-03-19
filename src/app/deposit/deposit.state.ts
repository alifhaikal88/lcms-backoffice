import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {contributionReducer} from "@app/deposit/contributions/store/contribution.reducer";
import {ContributionState} from "@app/deposit/contributions/store/contribution.state";
import {ContributionChannelState} from "@app/deposit/contribution-channels/store/contribution-channel.state";
import {contributionChannelReducer} from "@app/deposit/contribution-channels/store/contribution-channel.reducer";
import {
    ContributionVerificationState
} from "@app/deposit/contribution-verifications/store/contribution-verification.state";
import {
    contributionVerificationReducer
} from "@app/deposit/contribution-verifications/store/contribution-verification.reducer";
import {ContributionRejectionState} from "@app/deposit/contribution-rejections/store/contribution-rejection.state";
import {contributionRejectionReducer} from "@app/deposit/contribution-rejections/store/contribution-rejection.reducer";
import {
    contributionChannelProcessorReducer
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.reducer";
import {
    ContributionChannelProcessorState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";

export const FEATURE_NAME = 'deposit';
export const selectDepositModuleState = createFeatureSelector<DepositModuleState>(
    FEATURE_NAME
);

export interface DepositModuleState {
    contributionState: ContributionState;
    contributionChannelState: ContributionChannelState;
    contributionChannelProcessorState: ContributionChannelProcessorState;
    contributionVerificationState: ContributionVerificationState;
    contributionRejectionState: ContributionRejectionState;
}

export const reducers: ActionReducerMap<DepositModuleState> = {
    contributionState: contributionReducer,
    contributionChannelProcessorState:contributionChannelProcessorReducer,
    contributionChannelState: contributionChannelReducer,
    contributionVerificationState:contributionVerificationReducer,
    contributionRejectionState:contributionRejectionReducer,
};


export interface State extends AppState {
    deposit: DepositModuleState;
}
