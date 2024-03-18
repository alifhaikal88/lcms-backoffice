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

export interface WithdrawalAmendmentState {
    withdrawalAmendmentTaskResult: WithdrawalAmendmentTaskSummaryResult;
    withdrawalAmendmentTask: WithdrawalAmendmentTaskSummary;
    withdrawalAmendmentRecordResult: WithdrawalAmendmentRecordSummaryResult;
    withdrawalAmendmentResult: WithdrawalAmendmentResult;
    withdrawalAmendment: WithdrawalAmendment;
    withdrawalAmendmentAssignedTaskCount: number;
    withdrawalAmendmentPooledTaskCount: number;
}

export const initState: WithdrawalAmendmentState = {
    withdrawalAmendmentTaskResult: initWithdrawalAmendmentTaskResult,
    withdrawalAmendmentTask: initWithdrawalAmendmentTaskSummary,
    withdrawalAmendmentRecordResult: initWithdrawalAmendmentRecordResult,
    withdrawalAmendmentResult: initWithdrawalAmendmentResult,
    withdrawalAmendment: initWithdrawalAmendment,
    withdrawalAmendmentAssignedTaskCount: 0,
    withdrawalAmendmentPooledTaskCount: 0,
};
