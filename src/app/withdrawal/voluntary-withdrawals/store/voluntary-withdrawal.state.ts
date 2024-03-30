import {
    initVoluntaryWithdrawal,
    initVoluntaryWithdrawalRecordResult,
    initVoluntaryWithdrawalResult,
    initVoluntaryWithdrawalTaskResult,
    initVoluntaryWithdrawalTaskSummary,
    VoluntaryWithdrawal,
    VoluntaryWithdrawalRecordSummaryResult,
    VoluntaryWithdrawalResult,
    VoluntaryWithdrawalTaskSummary,
    VoluntaryWithdrawalTaskSummaryResult
} from '@app/shared/models/voluntary-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";

export interface VoluntaryWithdrawalState {
    voluntaryWithdrawalTaskResult: VoluntaryWithdrawalTaskSummaryResult;
    voluntaryWithdrawalTask: VoluntaryWithdrawalTaskSummary;
    voluntaryWithdrawalRecordResult: VoluntaryWithdrawalRecordSummaryResult;
    voluntaryWithdrawalResult: VoluntaryWithdrawalResult;
    voluntaryWithdrawal: VoluntaryWithdrawal;
    voluntaryWithdrawalAssignedTaskCount: number;
    voluntaryWithdrawalPooledTaskCount: number;
    voluntaryWithdrawalDocuments: WithdrawalDocument[];
    voluntaryWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    voluntaryWithdrawalTransactions: WithdrawalTransaction[];
    voluntaryWithdrawalBudget: WithdrawalBudget;
}

export const initState: VoluntaryWithdrawalState = {
    voluntaryWithdrawalTaskResult: initVoluntaryWithdrawalTaskResult,
    voluntaryWithdrawalTask: initVoluntaryWithdrawalTaskSummary,
    voluntaryWithdrawalRecordResult: initVoluntaryWithdrawalRecordResult,
    voluntaryWithdrawalResult: initVoluntaryWithdrawalResult,
    voluntaryWithdrawal: initVoluntaryWithdrawal,
    voluntaryWithdrawalAssignedTaskCount: 0,
    voluntaryWithdrawalPooledTaskCount: 0,
    voluntaryWithdrawalDocuments: initWithdrawalDocuments,
    voluntaryWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    voluntaryWithdrawalTransactions: initWithdrawalTransactions,
    voluntaryWithdrawalBudget: initWithdrawalBudget,
};
