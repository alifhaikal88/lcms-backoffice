import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {BusinessMonth} from "@app/shared/models/business-month.model";

export interface ContributorAccountMonthlyClosingBalance extends MetaObject {
    month: BusinessMonth;
    closingBalance: number;
}

export interface ContributorAccountMonthlyClosingBalanceResult {
    data: ContributorAccountMonthlyClosingBalance[];
    totalSize: number;
    page: number;
}

export const initContributorAccountMonthlyClosingBalances: ContributorAccountMonthlyClosingBalance[] = [];

export const initContributorAccountMonthlyClosingBalance: ContributorAccountMonthlyClosingBalance = {
    closingBalance: 0, month: undefined
};

export const initContributorAccountMonthlyClosingBalanceResult: ContributorAccountMonthlyClosingBalanceResult = {
    data: [], totalSize: 0, page: 0
};


