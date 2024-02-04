import {createSelector} from '@ngrx/store';
import {selectReceivableModuleState} from '@app/receivable/receivable.state';

export const selectContributionState = createSelector(selectReceivableModuleState, state => state.contributionState);
export const selectContributionResult = createSelector(selectContributionState, state => state.contributionResult);
export const selectContribution = createSelector(selectContributionState, state => state.contribution);
