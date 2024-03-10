import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";
import {
    ContributorAccountYearlyClosingBalanceType
} from "@app/shared/models/contributor-account-yearly-closing-balance-type.enum";

export interface ContributorAccountYearlyClosingBalance extends MetaObject {
    year: BusinessYear;
    averageBalance: number;
    lastBalance: number;
    balanceMonth: number;
    balanceType: ContributorAccountYearlyClosingBalanceType;
}

export interface ContributorAccountYearlyClosingBalanceResult {
    data: ContributorAccountYearlyClosingBalance[];
    totalSize: number;
    page: number;
}

export const initContributorAccountYearlyClosingBalances: ContributorAccountYearlyClosingBalance[] = [];

export const initContributorAccountYearlyClosingBalance: ContributorAccountYearlyClosingBalance = {
    averageBalance: 0, balanceType: undefined, lastBalance: 0, balanceMonth: 0, year: undefined
};

export const initContributorAccountYearlyClosingBalanceResult: ContributorAccountYearlyClosingBalanceResult = {
    data: [], totalSize: 0, page: 0
};


