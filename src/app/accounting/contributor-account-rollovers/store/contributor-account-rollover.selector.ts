import {createSelector} from '@ngrx/store';
import {selectAccountingModuleState} from '@app/accounting/accounting.state';

export const selectContributorAccountRolloverState = createSelector(selectAccountingModuleState, state => state.contributorAccountRolloverState);
export const selectContributorAccountRolloverResult = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverResult);
export const selectContributorAccountRollover = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRollover);
export const selectContributorAccountRolloverTaskCount = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverTaskCount);
export const selectContributorAccountRolloverAssignedTaskResult = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverTaskResult);
export const selectContributorAccountRolloverPooledTaskResult = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverTaskResult);
export const selectContributorAccountRolloverTask = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverTask);
export const selectContributorAccountRolloverRecordResult = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverRecordResult);
export const selectContributorAccountRolloverTransactions = createSelector(selectContributorAccountRolloverState, state => state.contributorAccountRolloverTransactions);
