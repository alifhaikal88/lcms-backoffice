import {createSelector} from '@ngrx/store';
import {selectAccountingModuleState} from '@app/accounting/accounting.state';

export const selectContributorJournalState = createSelector(selectAccountingModuleState, state => state.contributorJournalState);
export const selectContributorJournalResult = createSelector(selectContributorJournalState, state => state.contributorJournalResult);
export const selectContributorJournalCount = createSelector(selectContributorJournalResult, state => state.totalSize);
export const selectContributorJournal = createSelector(selectContributorJournalState, state => state.contributorJournal);
export const selectContributorJournalAssignedTaskResult = createSelector(selectContributorJournalState, state => state.contributorJournalTaskResult);
export const selectContributorJournalAssignedCountTask = createSelector(selectContributorJournalState, state => state.contributorJournalAssignedTaskCount);
export const selectContributorJournalPooledTaskResult = createSelector(selectContributorJournalState, state => state.contributorJournalTaskResult);
export const selectContributorJournalPooledCountTask = createSelector(selectContributorJournalState, state => state.contributorJournalPooledTaskCount);
export const selectContributorJournalTask = createSelector(selectContributorJournalState, state => state.contributorJournalTask);
export const selectContributorJournalRecordResult = createSelector(selectContributorJournalState, state => state.contributorJournalRecordResult);
export const selectContributorJournalEntries = createSelector(selectContributorJournalState, state => state.contributorJournalEntries);
export const selectContributorJournalTransactions = createSelector(selectContributorJournalState, state => state.contributorJournalTransactions);
