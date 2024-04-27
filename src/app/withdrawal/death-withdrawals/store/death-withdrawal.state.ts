import {
    DeathWithdrawal,
    DeathWithdrawalRecordSummaryResult,
    DeathWithdrawalResult,
    DeathWithdrawalTaskSummary,
    DeathWithdrawalTaskSummaryResult,
    initDeathWithdrawal,
    initDeathWithdrawalRecordResult,
    initDeathWithdrawalResult,
    initDeathWithdrawalTaskResult,
    initDeathWithdrawalTaskSummary
} from '@app/shared/models/death-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {
    DeathWithdrawalBeneficiary,
    initDeathWithdrawalBeneficiaries
} from "@app/shared/models/death-withdrawal-beneficiary.model";

export interface DeathWithdrawalState {
    deathWithdrawalTaskResult: DeathWithdrawalTaskSummaryResult;
    deathWithdrawalTask: DeathWithdrawalTaskSummary;
    deathWithdrawalRecordResult: DeathWithdrawalRecordSummaryResult;
    deathWithdrawalResult: DeathWithdrawalResult;
    deathWithdrawal: DeathWithdrawal;
    deathWithdrawalAssignedTaskCount: number;
    deathWithdrawalPooledTaskCount: number;
    deathWithdrawalDocuments: WithdrawalDocument[];
    deathWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    deathWithdrawalTransactions: WithdrawalTransaction[];
    deathWithdrawalBeneficiaries: DeathWithdrawalBeneficiary[];
    deathWithdrawalBudget: WithdrawalBudget;
}

export const initState: DeathWithdrawalState = {
    deathWithdrawalTaskResult: initDeathWithdrawalTaskResult,
    deathWithdrawalTask: initDeathWithdrawalTaskSummary,
    deathWithdrawalRecordResult: initDeathWithdrawalRecordResult,
    deathWithdrawalResult: initDeathWithdrawalResult,
    deathWithdrawal: initDeathWithdrawal,
    deathWithdrawalAssignedTaskCount: 0,
    deathWithdrawalPooledTaskCount: 0,
    deathWithdrawalDocuments: initWithdrawalDocuments,
    deathWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    deathWithdrawalTransactions: initWithdrawalTransactions,
    deathWithdrawalBeneficiaries: initDeathWithdrawalBeneficiaries,
    deathWithdrawalBudget: initWithdrawalBudget,
};
