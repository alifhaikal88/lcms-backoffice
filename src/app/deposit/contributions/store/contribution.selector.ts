import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from '@app/deposit/deposit.state';

export const selectContributionState = createSelector(selectDepositModuleState, state => state.contributionState);
export const selectContributionResult = createSelector(selectContributionState, state => state.contributionResult);
export const selectContribution = createSelector(selectContributionState, state => state.contribution);
