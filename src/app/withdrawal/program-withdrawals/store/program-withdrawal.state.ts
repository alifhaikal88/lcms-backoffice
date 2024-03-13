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

export interface ProgramWithdrawalState {
    programWithdrawalTaskResult: ProgramWithdrawalTaskSummaryResult;
    programWithdrawalTask: ProgramWithdrawalTaskSummary;
    programWithdrawalRecordResult: ProgramWithdrawalRecordSummaryResult;
    programWithdrawalResult: ProgramWithdrawalResult;
    programWithdrawal: ProgramWithdrawal;
    programWithdrawalAssignedTaskCount: number;
    programWithdrawalPooledTaskCount: number;
    programWithdrawalDocuments: WithdrawalDocument[];
    programWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    programWithdrawalTransactions: WithdrawalTransaction[];
    programWithdrawalBudget: WithdrawalBudget;
}

export const initState: ProgramWithdrawalState = {
    programWithdrawalTaskResult: initProgramWithdrawalTaskResult,
    programWithdrawalTask: initProgramWithdrawalTaskSummary,
    programWithdrawalRecordResult: initProgramWithdrawalRecordResult,
    programWithdrawalResult: initProgramWithdrawalResult,
    programWithdrawal: initProgramWithdrawal,
    programWithdrawalAssignedTaskCount: 0,
    programWithdrawalPooledTaskCount: 0,
    programWithdrawalDocuments: initWithdrawalDocuments,
    programWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    programWithdrawalTransactions: initWithdrawalTransactions,
    programWithdrawalBudget: initWithdrawalBudget,
};
