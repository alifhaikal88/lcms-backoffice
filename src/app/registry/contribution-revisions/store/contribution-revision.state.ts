import {
    ContributionRevision,
    ContributionRevisionRecordSummaryResult,
    ContributionRevisionResult,
    ContributionRevisionTaskSummary,
    ContributionRevisionTaskSummaryResult,
    initContributionRevision,
    initContributionRevisionRecordResult,
    initContributionRevisionResult,
    initContributionRevisionTaskResult,
    initContributionRevisionTaskSummary
} from '@app/shared/models/contribution-revision.model';

export interface ContributionRevisionState {
    contributionRevisionTaskResult: ContributionRevisionTaskSummaryResult;
    contributionRevisionTask: ContributionRevisionTaskSummary;
    contributionRevisionRecordResult: ContributionRevisionRecordSummaryResult;
    contributionRevisionResult: ContributionRevisionResult;
    contributionRevision: ContributionRevision;
    contributionRevisionAssignedTaskCount: number;
    contributionRevisionPooledTaskCount: number;
}

export const initState: ContributionRevisionState = {
    contributionRevisionTaskResult: initContributionRevisionTaskResult,
    contributionRevisionTask: initContributionRevisionTaskSummary,
    contributionRevisionRecordResult: initContributionRevisionRecordResult,
    contributionRevisionResult: initContributionRevisionResult,
    contributionRevision: initContributionRevision,
    contributionRevisionAssignedTaskCount: 0,
    contributionRevisionPooledTaskCount: 0,
};
