import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DividendCalculationCandidate extends MetaObject {
    averageMinimumBalance:number
    totalDividendAmount: number;
}

export interface DividendCalculationCandidateResult {
    data: DividendCalculationCandidate[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationCandidate: DividendCalculationCandidate = {
    averageMinimumBalance: 0, totalDividendAmount: 0
};

export const initDividendCalculationCandidates: DividendCalculationCandidate[] = [];

export const initDividendCalculationCandidateResult: DividendCalculationCandidateResult = {
    data: [], totalSize: 0, page: 0
};
