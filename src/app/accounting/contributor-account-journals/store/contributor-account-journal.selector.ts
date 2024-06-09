import {createSelector} from '@ngrx/store';
import {selectAccountingModuleState} from '@app/accounting/accounting.state';

export const selectContributorAccountJournalState = createSelector(selectAccountingModuleState, state => state.contributorAccountJournalState);
export const selectContributorAccountJournalResult = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalResult);
export const selectContributorAccountJournal = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournal);
export const selectContributorAccountJournalTaskCount = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalTaskCount);
export const selectContributorAccountJournalAssignedTaskResult = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalTaskResult);
export const selectContributorAccountJournalPooledTaskResult = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalTaskResult);
export const selectContributorAccountJournalTask = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalTask);
export const selectContributorAccountJournalRecordResult = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalRecordResult);
export const selectContributorAccountJournalEntries = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalEntries);
export const selectContributorAccountJournalTransactions = createSelector(selectContributorAccountJournalState, state => state.contributorAccountJournalTransactions);
