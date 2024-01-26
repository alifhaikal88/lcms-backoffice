import {
    initContributorJournal,
    initStateContributorJournalRecordResult, initStateContributorJournalResult,
    initStateContributorJournalTaskResult, initContributorJournalTaskSummary,
    ContributorJournal,
    ContributorJournalRecordSummaryResult,
    ContributorJournalResult,
    ContributorJournalTaskSummary,
    ContributorJournalTaskSummaryResult
} from '@app/shared/models/contributor-journal.model';
import {initContributorJournalEntries, ContributorJournalEntry} from '@app/shared/models/contributor-journal-entry.model';

export interface ContributorJournalState {
    contributorJournalTaskResult: ContributorJournalTaskSummaryResult;
    contributorJournalTask: ContributorJournalTaskSummary;
    contributorJournalRecordResult: ContributorJournalRecordSummaryResult;
    contributorJournalResult: ContributorJournalResult;
    contributorJournal: ContributorJournal;
    contributorJournalAssignedTaskCount: number;
    contributorJournalPooledTaskCount: number;
    contributorJournalEntries: ContributorJournalEntry[];
}

export const initState: ContributorJournalState = {
    contributorJournalTaskResult: initStateContributorJournalTaskResult,
    contributorJournalTask: initContributorJournalTaskSummary,
    contributorJournalRecordResult: initStateContributorJournalRecordResult,
    contributorJournalResult: initStateContributorJournalResult,
    contributorJournal: initContributorJournal,
    contributorJournalAssignedTaskCount: 0,
    contributorJournalPooledTaskCount: 0,
    contributorJournalEntries: initContributorJournalEntries,
};
