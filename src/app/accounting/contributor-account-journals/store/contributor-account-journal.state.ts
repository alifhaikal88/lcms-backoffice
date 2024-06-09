import {
    ContributorAccountJournal,
    ContributorAccountJournalRecordSummaryResult,
    ContributorAccountJournalResult,
    ContributorAccountJournalTaskSummary,
    ContributorAccountJournalTaskSummaryResult,
    initContributorAccountJournal,
    initContributorAccountJournalRecordResult,
    initContributorAccountJournalResult,
    initContributorAccountJournalTaskResult,
    initContributorAccountJournalTaskSummary
} from '@app/shared/models/contributor-account-journal.model';
import {
    ContributorAccountJournalEntry,
    initContributorAccountJournalEntries
} from '@app/shared/models/contributor-account-journal-entry.model';
import {
    ContributorAccountJournalTransaction,
    initContributorAccountJournalTransactions
} from "@app/shared/models/contributor-account-journal-transaction.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributorAccountJournalState {
    contributorAccountJournalTaskCount: TaskCount;
    contributorAccountJournalTaskResult: ContributorAccountJournalTaskSummaryResult;
    contributorAccountJournalTask: ContributorAccountJournalTaskSummary;
    contributorAccountJournalRecordResult: ContributorAccountJournalRecordSummaryResult;
    contributorAccountJournalResult: ContributorAccountJournalResult;
    contributorAccountJournal: ContributorAccountJournal;
    contributorAccountJournalEntries: ContributorAccountJournalEntry[];
    contributorAccountJournalTransactions: ContributorAccountJournalTransaction[];
}

export const initState: ContributorAccountJournalState = {
    contributorAccountJournalTaskCount: initTaskCount,
    contributorAccountJournalTaskResult: initContributorAccountJournalTaskResult,
    contributorAccountJournalTask: initContributorAccountJournalTaskSummary,
    contributorAccountJournalRecordResult: initContributorAccountJournalRecordResult,
    contributorAccountJournalResult: initContributorAccountJournalResult,
    contributorAccountJournal: initContributorAccountJournal,
    contributorAccountJournalEntries: initContributorAccountJournalEntries,
    contributorAccountJournalTransactions: initContributorAccountJournalTransactions,
};
