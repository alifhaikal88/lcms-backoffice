import {createSelector} from '@ngrx/store';
import {selectMaintenanceState} from '@app/registry/registry.state';

export const selectContributorJournalState = createSelector(selectMaintenanceState, state => state.ContributorJournalState);
export const selectContributorJournalResult = createSelector(selectContributorJournalState, state => state.ContributorJournalResult);
export const selectContributorJournalCount = createSelector(selectContributorJournalResult, state => state.totalSize);
export const selectContributorJournal = createSelector(selectContributorJournalState, state => state.contributorJournal);
export const selectContributorJournalAssignedTaskResult = createSelector(selectContributorJournalState, state => state.ContributorJournalTaskResult);
export const selectContributorJournalAssignedCountTask = createSelector(selectContributorJournalState, state => state.ContributorJournalAssignedTaskCount);
export const selectContributorJournalPooledTaskResult = createSelector(selectContributorJournalState, state => state.ContributorJournalTaskResult);
export const selectContributorJournalPooledCountTask = createSelector(selectContributorJournalState, state => state.ContributorJournalPooledTaskCount);
export const selectContributorJournalTask = createSelector(selectContributorJournalState, state => state.ContributorJournalTask);
export const selectContributorJournalRecordResult = createSelector(selectContributorJournalState, state => state.ContributorJournalRecordResult);
export const selectContributorJournalThreads = createSelector(selectContributorJournalState, state => state.ContributorJournalThreads);
export const selectContributorJournalMaterials = createSelector(selectContributorJournalState, state => state.ContributorJournalMaterials);
export const selectContributorJournalPlans = createSelector(selectContributorJournalState, state => state.ContributorJournalPlans);
export const selectContributorJournalPhotos = createSelector(selectContributorJournalState, state => state.ContributorJournalPhotos);
export const selectContributorJournalDocuments = createSelector(selectContributorJournalState, state => state.ContributorJournalDocuments);
