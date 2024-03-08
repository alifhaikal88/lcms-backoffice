import {MetaObject} from '@app/shared/models/meta-object.model';
import {BusinessYear} from "@app/shared/models/business-year.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface DividendSimulationOptionItem extends MetaObject {
    dividendAmount: number;
    averageBalance: number;
    year: BusinessYear;
    account: ContributorAccount;
}

export interface DividendSimulationOptionItemResult {
    data: DividendSimulationOptionItem[];
    totalSize: number;
    page: number;
}

export const initDividendSimulationOptionItem: DividendSimulationOptionItem = {
    account: undefined, averageBalance: 0, dividendAmount: 0, year: undefined
};

export const initDividendSimulationOptionItems: DividendSimulationOptionItem[] = [];

export const initDividendSimulationOptionItemResult: DividendSimulationOptionItemResult = {
    data: [], totalSize: 0, page: 0
};
