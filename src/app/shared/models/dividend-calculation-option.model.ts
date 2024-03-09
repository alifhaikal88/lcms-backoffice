import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DividendCalculationOption extends MetaObject {
    dividendRate: number;
    totalAmount: number;
}

export interface DividendCalculationOptionResult {
    data: DividendCalculationOption[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationOption: DividendCalculationOption = {
    dividendRate: 0, totalAmount: 0
};

export const initDividendCalculationOptions: DividendCalculationOption[] = [];

export const initDividendCalculationOptionResult: DividendCalculationOptionResult = {
    data: [], totalSize: 0, page: 0
};
