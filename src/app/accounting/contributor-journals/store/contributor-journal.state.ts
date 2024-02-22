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

export interface ContributorJournalState {
    contributorJournalTaskResult: ContributorJournalTaskSummaryResult;
    contributorJournalTask: ContributorJournalTaskSummary;
    contributorJournalRecordResult: ContributorJournalRecordSummaryResult;
    contributorJournalResult: ContributorJournalResult;
    contributorJournal: ContributorJournal;
    contributorJournalAssignedTaskCount: number;
    contributorJournalPooledTaskCount: number;
    contributorJournalEntries: ContributorJournalEntry[];
    contributorJournalTransactions: ContributorJournalTransaction[];
}

export const initState: ContributorJournalState = {
    contributorJournalTaskResult: initContributorJournalTaskResult,
    contributorJournalTask: initContributorJournalTaskSummary,
    contributorJournalRecordResult: initContributorJournalRecordResult,
    contributorJournalResult: initContributorJournalResult,
    contributorJournal: initContributorJournal,
    contributorJournalAssignedTaskCount: 0,
    contributorJournalPooledTaskCount: 0,
    contributorJournalEntries: initContributorJournalEntries,
    contributorJournalTransactions: initContributorJournalTransactions,
};
