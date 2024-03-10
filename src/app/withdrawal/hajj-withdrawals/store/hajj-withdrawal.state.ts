import {
    HajjWithdrawal,
    HajjWithdrawalRecordSummaryResult,
    HajjWithdrawalResult,
    HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult,
    initHajjWithdrawal,
    initHajjWithdrawalRecordResult,
    initHajjWithdrawalResult,
    initHajjWithdrawalTaskResult,
    initHajjWithdrawalTaskSummary
} from '@app/shared/models/hajj-withdrawal.model';

export interface HajjWithdrawalState {
    hajjWithdrawalTaskResult: HajjWithdrawalTaskSummaryResult;
    hajjWithdrawalTask: HajjWithdrawalTaskSummary;
    hajjWithdrawalRecordResult: HajjWithdrawalRecordSummaryResult;
    hajjWithdrawalResult: HajjWithdrawalResult;
    hajjWithdrawal: HajjWithdrawal;
    hajjWithdrawalAssignedTaskCount: number;
    hajjWithdrawalPooledTaskCount: number;
}

export const initState: HajjWithdrawalState = {
    hajjWithdrawalTaskResult: initHajjWithdrawalTaskResult,
    hajjWithdrawalTask: initHajjWithdrawalTaskSummary,
    hajjWithdrawalRecordResult: initHajjWithdrawalRecordResult,
    hajjWithdrawalResult: initHajjWithdrawalResult,
    hajjWithdrawal: initHajjWithdrawal,
    hajjWithdrawalAssignedTaskCount: 0,
    hajjWithdrawalPooledTaskCount: 0,
};
