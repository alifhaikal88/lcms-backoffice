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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface EducationWithdrawalState {
    educationWithdrawalTaskCount: TaskCount;
    educationWithdrawalTaskResult: EducationWithdrawalTaskSummaryResult;
    educationWithdrawalTask: EducationWithdrawalTaskSummary;
    educationWithdrawalRecordResult: EducationWithdrawalRecordSummaryResult;
    educationWithdrawalResult: EducationWithdrawalResult;
    educationWithdrawal: EducationWithdrawal;
    educationWithdrawalDocuments: WithdrawalDocument[];
    educationWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    educationWithdrawalTransactions: WithdrawalTransaction[];
    educationWithdrawalBudget: WithdrawalBudget;
}

export const initState: EducationWithdrawalState = {
    educationWithdrawalTaskCount: initTaskCount,
    educationWithdrawalTaskResult: initEducationWithdrawalTaskResult,
    educationWithdrawalTask: initEducationWithdrawalTaskSummary,
    educationWithdrawalRecordResult: initEducationWithdrawalRecordResult,
    educationWithdrawalResult: initEducationWithdrawalResult,
    educationWithdrawal: initEducationWithdrawal,
    educationWithdrawalDocuments: initWithdrawalDocuments,
    educationWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    educationWithdrawalTransactions: initWithdrawalTransactions,
    educationWithdrawalBudget: initWithdrawalBudget,
};
