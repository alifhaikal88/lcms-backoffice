import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DividendCalculationOption extends MetaObject {
    dividendRate: number;
    totalDividendAmount: number;
    simulatedDate: Date;
    selected: boolean;
}

export interface DividendCalculationOptionResult {
    data: DividendCalculationOption[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationOption: DividendCalculationOption = {
    selected: false,
    simulatedDate: undefined,
    dividendRate: 0, totalDividendAmount: 0
};

export const initDividendCalculationOptions: DividendCalculationOption[] = [];

export const initDividendCalculationOptionResult: DividendCalculationOptionResult = {
    data: [], totalSize: 0, page: 0
};
