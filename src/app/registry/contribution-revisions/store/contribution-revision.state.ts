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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributionRevisionState {
    contributionRevisionTaskCount: TaskCount;
    contributionRevisionTaskResult: ContributionRevisionTaskSummaryResult;
    contributionRevisionTask: ContributionRevisionTaskSummary;
    contributionRevisionRecordResult: ContributionRevisionRecordSummaryResult;
    contributionRevisionResult: ContributionRevisionResult;
    contributionRevision: ContributionRevision;
}

export const initState: ContributionRevisionState = {
    contributionRevisionTaskCount: initTaskCount,
    contributionRevisionTaskResult: initContributionRevisionTaskResult,
    contributionRevisionTask: initContributionRevisionTaskSummary,
    contributionRevisionRecordResult: initContributionRevisionRecordResult,
    contributionRevisionResult: initContributionRevisionResult,
    contributionRevision: initContributionRevision,
};
