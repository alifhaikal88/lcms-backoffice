import {
    ContributorAccountRollover,
    ContributorAccountRolloverRecordSummaryResult,
    ContributorAccountRolloverResult,
    ContributorAccountRolloverTaskSummary,
    ContributorAccountRolloverTaskSummaryResult,
    initContributorAccountRollover,
    initContributorAccountRolloverRecordResult,
    initContributorAccountRolloverResult,
    initContributorAccountRolloverTaskResult,
    initContributorAccountRolloverTaskSummary
} from '@app/shared/models/contributor-account-rollover.model';
import {
    ContributorAccountRolloverTransaction,
    initContributorAccountRolloverTransactions
} from "@app/shared/models/contributor-account-rollover-transaction.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributorAccountRolloverState {
    contributorAccountRolloverTaskCount: TaskCount;
    contributorAccountRolloverTaskResult: ContributorAccountRolloverTaskSummaryResult;
    contributorAccountRolloverTask: ContributorAccountRolloverTaskSummary;
    contributorAccountRolloverRecordResult: ContributorAccountRolloverRecordSummaryResult;
    contributorAccountRolloverResult: ContributorAccountRolloverResult;
    contributorAccountRollover: ContributorAccountRollover;
    contributorAccountRolloverTransactions: ContributorAccountRolloverTransaction[];
}

export const initState: ContributorAccountRolloverState = {
    contributorAccountRolloverTaskCount: initTaskCount,
    contributorAccountRolloverTaskResult: initContributorAccountRolloverTaskResult,
    contributorAccountRolloverTask: initContributorAccountRolloverTaskSummary,
    contributorAccountRolloverRecordResult: initContributorAccountRolloverRecordResult,
    contributorAccountRolloverResult: initContributorAccountRolloverResult,
    contributorAccountRollover: initContributorAccountRollover,
    contributorAccountRolloverTransactions: initContributorAccountRolloverTransactions,
};
