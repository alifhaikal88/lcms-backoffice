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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface WithdrawalCancellationState {
    withdrawalCancellationTaskCount: TaskCount;
    withdrawalCancellationTaskResult: WithdrawalCancellationTaskSummaryResult;
    withdrawalCancellationTask: WithdrawalCancellationTaskSummary;
    withdrawalCancellationRecordResult: WithdrawalCancellationRecordSummaryResult;
    withdrawalCancellationResult: WithdrawalCancellationResult;
    withdrawalCancellation: WithdrawalCancellation;
}

export const initState: WithdrawalCancellationState = {
    withdrawalCancellationTaskCount: initTaskCount,
    withdrawalCancellationTaskResult: initWithdrawalCancellationTaskResult,
    withdrawalCancellationTask: initWithdrawalCancellationTaskSummary,
    withdrawalCancellationRecordResult: initWithdrawalCancellationRecordResult,
    withdrawalCancellationResult: initWithdrawalCancellationResult,
    withdrawalCancellation: initWithdrawalCancellation,
};
