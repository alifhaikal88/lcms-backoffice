import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface GazetteDeclarationTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface GazetteDeclarationTransactionResult {
    data: GazetteDeclarationTransaction[];
    totalSize: number;
    page: number;
}

export const initGazetteDeclarationTransaction: GazetteDeclarationTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initGazetteDeclarationTransactions: GazetteDeclarationTransaction[] = [];

export const initGazetteDeclarationTransactionResult: GazetteDeclarationTransactionResult = {
    data: [], totalSize: 0, page: 0
};
