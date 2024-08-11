import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorAccountState = createSelector(selectRegistryModuleState, state => state.contributorAccountState);
export const selectContributorAccountResult = createSelector(selectContributorAccountState, state => state.contributorAccountResult);
export const selectPredormantContributorAccountResult = createSelector(selectContributorAccountState, state => state.predormantContributorAccountResult);
export const selectDormantContributorAccountResult = createSelector(selectContributorAccountState, state => state.dormantContributorAccountResult);
export const selectContributorAccounts = createSelector(selectContributorAccountState, state => state.contributorAccounts);
export const selectContributorAccountChoices = createSelector(selectContributorAccountState, state => state.contributorAccountChoices);
export const selectContributorAccount = createSelector(selectContributorAccountState, state => state.contributorAccount);
export const selectContributorAccountAuditResult = createSelector(selectContributorAccountState, state => state.contributorAccountAuditResult);
export const selectWithdrawals = createSelector(selectContributorAccountState, state => state.withdrawals);
export const selectContributionInstructions = createSelector(selectContributorAccountState, state => state.contributionInstructions);
export const selectCurrentContributorAccountEntries = createSelector(selectContributorAccountState, state => state.currentContributorAccountEntries);
export const selectYearlyContributorAccountEntries = createSelector(selectContributorAccountState, state => state.yearlyContributorAccountEntries);
export const selectContributionAccountMonthlyClosingBalances = createSelector(selectContributorAccountState, state => state.contributorAccountMonthlyClosingBalances);
export const selectContributionAccountYearlyClosingBalances = createSelector(selectContributorAccountState, state => state.contributorAccountYearlyClosingBalances);
