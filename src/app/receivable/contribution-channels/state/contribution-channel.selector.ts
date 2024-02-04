import {createSelector} from '@ngrx/store';
import {selectReceivableModuleState} from '@app/receivable/receivable.state';

export const selectContributionChannelState = createSelector(selectReceivableModuleState, state => state.contributionChannelState);
export const selectContributionChannelResult = createSelector(selectContributionChannelState, state => state.contributionChannelResult);
export const selectContributionChannel = createSelector(selectContributionChannelState, state => state.contributionChannel);
