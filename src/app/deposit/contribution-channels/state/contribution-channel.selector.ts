import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from '@app/deposit/deposit.state';

export const selectContributionChannelState = createSelector(selectDepositModuleState, state => state.contributionChannelState);
export const selectContributionChannelResult = createSelector(selectContributionChannelState, state => state.contributionChannelResult);
export const selectContributionChannelChoices = createSelector(selectContributionChannelState, state => state.contributionChannelChoices);
export const selectContributionChannel = createSelector(selectContributionChannelState, state => state.contributionChannel);
