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
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface HajjWithdrawalState {
    hajjWithdrawalTaskCount: TaskCount;
    hajjWithdrawalTaskResult: HajjWithdrawalTaskSummaryResult;
    hajjWithdrawalTask: HajjWithdrawalTaskSummary;
    hajjWithdrawalRecordResult: HajjWithdrawalRecordSummaryResult;
    hajjWithdrawalResult: HajjWithdrawalResult;
    hajjWithdrawal: HajjWithdrawal;
    hajjWithdrawalDocuments: WithdrawalDocument[];
    hajjWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    hajjWithdrawalTransactions: WithdrawalTransaction[];
}

export const initState: HajjWithdrawalState = {
    hajjWithdrawalTaskCount: initTaskCount,
    hajjWithdrawalTaskResult: initHajjWithdrawalTaskResult,
    hajjWithdrawalTask: initHajjWithdrawalTaskSummary,
    hajjWithdrawalRecordResult: initHajjWithdrawalRecordResult,
    hajjWithdrawalResult: initHajjWithdrawalResult,
    hajjWithdrawal: initHajjWithdrawal,
    hajjWithdrawalDocuments: initWithdrawalDocuments,
    hajjWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    hajjWithdrawalTransactions: initWithdrawalTransactions,
};
