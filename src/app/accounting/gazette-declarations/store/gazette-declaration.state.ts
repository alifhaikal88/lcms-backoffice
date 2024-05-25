import {
    initGazetteDeclaration,
    initGazetteDeclarationRecordResult,
    initGazetteDeclarationResult,
    initGazetteDeclarations,
    initGazetteDeclarationTaskResult,
    initGazetteDeclarationTaskSummary,
    GazetteDeclaration,
    GazetteDeclarationRecordSummaryResult,
    GazetteDeclarationResult,
    GazetteDeclarationTaskSummary,
    GazetteDeclarationTaskSummaryResult
} from '@app/shared/models/gazette-declaration.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";
import {initWithdrawals, Withdrawal} from "@app/shared/models/withdrawal.model";
import {
    GazetteDeclarationAccount,
    initGazetteDeclarationAccounts
} from "@app/shared/models/gazette-declaration-account.model";
import {
    GazetteDeclarationVoucher,
    initGazetteDeclarationVouchers
} from "@app/shared/models/gazette-declaration-voucher.model";
import {
    GazetteDeclarationTransaction,
    initGazetteDeclarationTransactions
} from "@app/shared/models/gazette-declaration-transaction.model";
import {
    GazetteDeclarationDocument,
    initGazetteDeclarationDocuments
} from "@app/shared/models/gazette-declaration-document.model";
import {ContributorAccount, initContributorAccounts} from "@app/shared/models/contributor-account.model";
import {initVouchers, Voucher} from "@app/shared/models/voucher.model";

export interface GazetteDeclarationState {
    gazetteDeclarationTaskCount: TaskCount;
    gazetteDeclarationTaskResult: GazetteDeclarationTaskSummaryResult;
    gazetteDeclarationTask: GazetteDeclarationTaskSummary;
    gazetteDeclarationRecordResult: GazetteDeclarationRecordSummaryResult;
    gazetteDeclarationResult: GazetteDeclarationResult;
    gazetteDeclaration: GazetteDeclaration;
    gazetteDeclarations: GazetteDeclaration[],
    gazetteDeclarationAccounts: GazetteDeclarationAccount[];
    gazetteDeclarationVouchers: GazetteDeclarationVoucher[];
    gazetteDeclarationTransactions: GazetteDeclarationTransaction[];
    gazetteDeclarationDocuments: GazetteDeclarationDocument[];
    dormantContributorAccounts: ContributorAccount[];
    dormantVouchers: Voucher[];
}

export const initState: GazetteDeclarationState = {
    gazetteDeclarationTaskCount: initTaskCount,
    gazetteDeclarationTaskResult: initGazetteDeclarationTaskResult,
    gazetteDeclarationTask: initGazetteDeclarationTaskSummary,
    gazetteDeclarationRecordResult: initGazetteDeclarationRecordResult,
    gazetteDeclarationResult: initGazetteDeclarationResult,
    gazetteDeclaration: initGazetteDeclaration,
    gazetteDeclarations: initGazetteDeclarations,
    gazetteDeclarationAccounts: initGazetteDeclarationAccounts,
    gazetteDeclarationVouchers: initGazetteDeclarationVouchers,
    gazetteDeclarationTransactions: initGazetteDeclarationTransactions,
    gazetteDeclarationDocuments: initGazetteDeclarationDocuments,
    dormantContributorAccounts: initContributorAccounts,
    dormantVouchers: initVouchers,
};
