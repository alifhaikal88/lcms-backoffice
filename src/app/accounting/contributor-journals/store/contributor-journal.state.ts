import {
    ContributorJournal,
    ContributorJournalRecordSummaryResult,
    ContributorJournalResult,
    ContributorJournalTaskSummary,
    ContributorJournalTaskSummaryResult,
    initContributorJournal,
    initContributorJournalRecordResult,
    initContributorJournalResult,
    initContributorJournalTaskResult,
    initContributorJournalTaskSummary
} from '@app/shared/models/contributor-journal.model';
import {
    ContributorJournalEntry,
    initContributorJournalEntries
} from '@app/shared/models/contributor-journal-entry.model';
import {
    ContributorJournalTransaction,
    initContributorJournalTransactions
} from "@app/shared/models/contributor-journal-transaction.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributorJournalState {
    contributorJournalTaskCount: TaskCount;
    contributorJournalTaskResult: ContributorJournalTaskSummaryResult;
    contributorJournalTask: ContributorJournalTaskSummary;
    contributorJournalRecordResult: ContributorJournalRecordSummaryResult;
    contributorJournalResult: ContributorJournalResult;
    contributorJournal: ContributorJournal;
    contributorJournalEntries: ContributorJournalEntry[];
    contributorJournalTransactions: ContributorJournalTransaction[];
}

export const initState: ContributorJournalState = {
    contributorJournalTaskCount: initTaskCount,
    contributorJournalTaskResult: initContributorJournalTaskResult,
    contributorJournalTask: initContributorJournalTaskSummary,
    contributorJournalRecordResult: initContributorJournalRecordResult,
    contributorJournalResult: initContributorJournalResult,
    contributorJournal: initContributorJournal,
    contributorJournalEntries: initContributorJournalEntries,
    contributorJournalTransactions: initContributorJournalTransactions,
};
