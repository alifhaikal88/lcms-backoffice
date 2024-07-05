import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DividendCalculationOption extends MetaObject {
    dividendRate: number;
    dividendFactor: number;
    totalDividendAmount: number;
    bonusRate: number;
    bonusFactor: number;
    totalBonusAmount: number;
    simulatedDate: Date;
    credited: boolean;
    preesnted: boolean;
    selected: boolean;
}

export interface DividendCalculationOptionResult {
    data: DividendCalculationOption[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationOption: DividendCalculationOption = {
    bonusFactor: 0, credited: false, dividendFactor: 0, preesnted: false,
    bonusRate: 0, totalBonusAmount: 0,
    selected: false,
    simulatedDate: undefined,
    dividendRate: 0, totalDividendAmount: 0
};

export const initDividendCalculationOptions: DividendCalculationOption[] = [];

export const initDividendCalculationOptionResult: DividendCalculationOptionResult = {
    data: [], totalSize: 0, page: 0
};
