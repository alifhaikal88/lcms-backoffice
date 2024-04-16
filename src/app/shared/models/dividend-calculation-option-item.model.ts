import {MetaObject} from '@app/shared/models/meta-object.model';
import {BusinessYear} from "@app/shared/models/business-year.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface DividendCalculationOptionItem extends MetaObject {
    dividendAmount: number;
    bonusAmount: number;
    averageBalance: number;
    year: BusinessYear;
    account: ContributorAccount;
}

export interface DividendCalculationOptionItemResult {
    data: DividendCalculationOptionItem[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationOptionItem: DividendCalculationOptionItem = {
    bonusAmount: 0,
    account: undefined, averageBalance: 0, dividendAmount: 0, year: undefined
};

export const initDividendCalculationOptionItems: DividendCalculationOptionItem[] = [];

export const initDividendCalculationOptionItemResult: DividendCalculationOptionItemResult = {
    data: [], totalSize: 0, page: 0
};
