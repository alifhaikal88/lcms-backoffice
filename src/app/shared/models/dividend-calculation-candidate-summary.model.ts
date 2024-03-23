import {MetaObject} from "@app/shared/models/meta-object.model";

export interface DividendCalculationCandidateSummary extends MetaObject {
    scheme: string;
    extension: string;
    totalCount: number;
}

export interface DividendCalculationCandidateSummaryResult {
    data: DividendCalculationCandidateSummary[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationCandidateSummary: DividendCalculationCandidateSummary = {
    extension: "", scheme: "", totalCount: 0

};

export const initDividendCalculationCandidateSummaries: DividendCalculationCandidateSummary[] = [];

export const initDividendCalculationCandidateSummaryResult: DividendCalculationCandidateSummaryResult = {
    data: [], totalSize: 0, page: 0
};
