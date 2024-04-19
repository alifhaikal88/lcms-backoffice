import {
    ContributorRevision,
    ContributorRevisionRecordSummaryResult,
    ContributorRevisionResult,
    ContributorRevisionTaskSummary,
    ContributorRevisionTaskSummaryResult,
    initContributorRevision,
    initContributorRevisionRecordResult,
    initContributorRevisionResult,
    initContributorRevisionTaskResult,
    initContributorRevisionTaskSummary
} from '@app/shared/models/contributor-revision.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributorRevisionState {
    contributorRevisionTaskCount: TaskCount;
    contributorRevisionTaskResult: ContributorRevisionTaskSummaryResult;
    contributorRevisionTask: ContributorRevisionTaskSummary;
    contributorRevisionRecordResult: ContributorRevisionRecordSummaryResult;
    contributorRevisionResult: ContributorRevisionResult;
    contributorRevision: ContributorRevision;
}

export const initState: ContributorRevisionState = {
    contributorRevisionTaskCount: initTaskCount,
    contributorRevisionTaskResult: initContributorRevisionTaskResult,
    contributorRevisionTask: initContributorRevisionTaskSummary,
    contributorRevisionRecordResult: initContributorRevisionRecordResult,
    contributorRevisionResult: initContributorRevisionResult,
    contributorRevision: initContributorRevision,
};
