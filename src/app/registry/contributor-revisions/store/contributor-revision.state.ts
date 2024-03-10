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

export interface ContributorRevisionState {
    contributorRevisionTaskResult: ContributorRevisionTaskSummaryResult;
    contributorRevisionTask: ContributorRevisionTaskSummary;
    contributorRevisionRecordResult: ContributorRevisionRecordSummaryResult;
    contributorRevisionResult: ContributorRevisionResult;
    contributorRevision: ContributorRevision;
    contributorRevisionAssignedTaskCount: number;
    contributorRevisionPooledTaskCount: number;
}

export const initState: ContributorRevisionState = {
    contributorRevisionTaskResult: initContributorRevisionTaskResult,
    contributorRevisionTask: initContributorRevisionTaskSummary,
    contributorRevisionRecordResult: initContributorRevisionRecordResult,
    contributorRevisionResult: initContributorRevisionResult,
    contributorRevision: initContributorRevision,
    contributorRevisionAssignedTaskCount: 0,
    contributorRevisionPooledTaskCount: 0,
};
