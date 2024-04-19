import {
    initProgramWithdrawal,
    initProgramWithdrawalRecordResult,
    initProgramWithdrawalResult,
    initProgramWithdrawalTaskResult,
    initProgramWithdrawalTaskSummary,
    ProgramWithdrawal,
    ProgramWithdrawalRecordSummaryResult,
    ProgramWithdrawalResult,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from '@app/shared/models/program-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ProgramWithdrawalState {
    programWithdrawalTaskCount: TaskCount;
    programWithdrawalTaskResult: ProgramWithdrawalTaskSummaryResult;
    programWithdrawalTask: ProgramWithdrawalTaskSummary;
    programWithdrawalRecordResult: ProgramWithdrawalRecordSummaryResult;
    programWithdrawalResult: ProgramWithdrawalResult;
    programWithdrawal: ProgramWithdrawal;
    programWithdrawalDocuments: WithdrawalDocument[];
    programWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    programWithdrawalTransactions: WithdrawalTransaction[];
    programWithdrawalBudget: WithdrawalBudget;
}

export const initState: ProgramWithdrawalState = {
    programWithdrawalTaskCount: initTaskCount,
    programWithdrawalTaskResult: initProgramWithdrawalTaskResult,
    programWithdrawalTask: initProgramWithdrawalTaskSummary,
    programWithdrawalRecordResult: initProgramWithdrawalRecordResult,
    programWithdrawalResult: initProgramWithdrawalResult,
    programWithdrawal: initProgramWithdrawal,
    programWithdrawalDocuments: initWithdrawalDocuments,
    programWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    programWithdrawalTransactions: initWithdrawalTransactions,
    programWithdrawalBudget: initWithdrawalBudget,
};
