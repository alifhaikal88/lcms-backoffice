import {
    initWithdrawalCancellation,
    initWithdrawalCancellationRecordResult,
    initWithdrawalCancellationResult,
    initWithdrawalCancellationTaskResult,
    initWithdrawalCancellationTaskSummary,
    WithdrawalCancellation,
    WithdrawalCancellationRecordSummaryResult,
    WithdrawalCancellationResult,
    WithdrawalCancellationTaskSummary,
    WithdrawalCancellationTaskSummaryResult
} from '@app/shared/models/withdrawal-cancellation.model';

export interface WithdrawalCancellationState {
    withdrawalCancellationTaskResult: WithdrawalCancellationTaskSummaryResult;
    withdrawalCancellationTask: WithdrawalCancellationTaskSummary;
    withdrawalCancellationRecordResult: WithdrawalCancellationRecordSummaryResult;
    withdrawalCancellationResult: WithdrawalCancellationResult;
    withdrawalCancellation: WithdrawalCancellation;
    withdrawalCancellationAssignedTaskCount: number;
    withdrawalCancellationPooledTaskCount: number;
}

export const initState: WithdrawalCancellationState = {
    withdrawalCancellationTaskResult: initWithdrawalCancellationTaskResult,
    withdrawalCancellationTask: initWithdrawalCancellationTaskSummary,
    withdrawalCancellationRecordResult: initWithdrawalCancellationRecordResult,
    withdrawalCancellationResult: initWithdrawalCancellationResult,
    withdrawalCancellation: initWithdrawalCancellation,
    withdrawalCancellationAssignedTaskCount: 0,
    withdrawalCancellationPooledTaskCount: 0,
};
