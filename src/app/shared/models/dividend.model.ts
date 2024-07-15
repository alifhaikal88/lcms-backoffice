import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface Dividend extends MetaObject {
    uuid: string;
    sourceNo: string;
    year: number;
    declaredDate: Date | null;
    dividendRate:number;
    dividendFactor:number;
    totalDividendAmount:number;
    bonusRate:number;
    bonusFactor:number;
    totalBonusAmount:number;
}

export interface DividendResult {
    data: Dividend[];
    totalSize: number;
    page: number;
}

export const initDividends: Dividend[] = [];

export const initDividend: Dividend = {
    bonusFactor: 0,
    bonusRate: 0,
    declaredDate: undefined,
    dividendFactor: 0,
    dividendRate: 0,
    sourceNo: "",
    totalBonusAmount: 0,
    totalDividendAmount: 0,
    uuid: "",
    year: 0
};

export const initDividendResult: DividendResult = {
    data: [], totalSize: 0, page: 0
};


