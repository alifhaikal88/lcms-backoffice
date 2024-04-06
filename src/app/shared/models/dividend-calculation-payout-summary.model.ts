import {MetaObject} from "@app/shared/models/meta-object.model";
import {DividendCalculationPayoutType} from "@app/shared/models/dividend-calculation-payout-type.enum";

export interface DividendCalculationPayoutSummary extends MetaObject {
    payoutType: DividendCalculationPayoutType;
    totalCount: number;
}

export interface DividendCalculationPayoutSummaryResult {
    data: DividendCalculationPayoutSummary[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationPayoutSummary: DividendCalculationPayoutSummary = {
    payoutType: undefined, totalCount: 0

};

export const initDividendCalculationPayoutSummaries: DividendCalculationPayoutSummary[] = [];

export const initDividendCalculationPayoutSummaryResult: DividendCalculationPayoutSummaryResult = {
    data: [], totalSize: 0, page: 0
};
