import {
    initWithdrawalAmendment,
    initWithdrawalAmendmentRecordResult,
    initWithdrawalAmendmentResult,
    initWithdrawalAmendmentTaskResult,
    initWithdrawalAmendmentTaskSummary,
    WithdrawalAmendment,
    WithdrawalAmendmentRecordSummaryResult,
    WithdrawalAmendmentResult,
    WithdrawalAmendmentTaskSummary,
    WithdrawalAmendmentTaskSummaryResult
} from '@app/shared/models/withdrawal-amendment.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface WithdrawalAmendmentState {
    withdrawalAmendmentTaskCount: TaskCount;
    withdrawalAmendmentTaskResult: WithdrawalAmendmentTaskSummaryResult;
    withdrawalAmendmentTask: WithdrawalAmendmentTaskSummary;
    withdrawalAmendmentRecordResult: WithdrawalAmendmentRecordSummaryResult;
    withdrawalAmendmentResult: WithdrawalAmendmentResult;
    withdrawalAmendment: WithdrawalAmendment;
}

export const initState: WithdrawalAmendmentState = {
    withdrawalAmendmentTaskCount: initTaskCount,
    withdrawalAmendmentTaskResult: initWithdrawalAmendmentTaskResult,
    withdrawalAmendmentTask: initWithdrawalAmendmentTaskSummary,
    withdrawalAmendmentRecordResult: initWithdrawalAmendmentRecordResult,
    withdrawalAmendmentResult: initWithdrawalAmendmentResult,
    withdrawalAmendment: initWithdrawalAmendment,
};
