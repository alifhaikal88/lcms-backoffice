import {
    EducationWithdrawal,
    EducationWithdrawalRecordSummaryResult,
    EducationWithdrawalResult,
    EducationWithdrawalTaskSummary,
    EducationWithdrawalTaskSummaryResult,
    initEducationWithdrawal,
    initEducationWithdrawalRecordResult,
    initEducationWithdrawalResult,
    initEducationWithdrawalTaskResult,
    initEducationWithdrawalTaskSummary
} from '@app/shared/models/education-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";

export interface EducationWithdrawalState {
    educationWithdrawalTaskResult: EducationWithdrawalTaskSummaryResult;
    educationWithdrawalTask: EducationWithdrawalTaskSummary;
    educationWithdrawalRecordResult: EducationWithdrawalRecordSummaryResult;
    educationWithdrawalResult: EducationWithdrawalResult;
    educationWithdrawal: EducationWithdrawal;
    educationWithdrawalAssignedTaskCount: number;
    educationWithdrawalPooledTaskCount: number;
    educationWithdrawalDocuments: WithdrawalDocument[];
    educationWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    educationWithdrawalTransactions: WithdrawalTransaction[];
    educationWithdrawalBudget: WithdrawalBudget;
}

export const initState: EducationWithdrawalState = {
    educationWithdrawalTaskResult: initEducationWithdrawalTaskResult,
    educationWithdrawalTask: initEducationWithdrawalTaskSummary,
    educationWithdrawalRecordResult: initEducationWithdrawalRecordResult,
    educationWithdrawalResult: initEducationWithdrawalResult,
    educationWithdrawal: initEducationWithdrawal,
    educationWithdrawalAssignedTaskCount: 0,
    educationWithdrawalPooledTaskCount: 0,
    educationWithdrawalDocuments: initWithdrawalDocuments,
    educationWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    educationWithdrawalTransactions: initWithdrawalTransactions,
    educationWithdrawalBudget: initWithdrawalBudget,
};
