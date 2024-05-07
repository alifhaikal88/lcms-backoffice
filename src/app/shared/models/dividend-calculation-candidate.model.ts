import {MetaObject} from '@app/shared/models/meta-object.model';
import {DividendCalculationPayoutType} from "@app/shared/models/dividend-calculation-payout-type.enum";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface DividendCalculationCandidate extends MetaObject {
    averageMinimumBalance: number
    totalDividendAmount: number;
    dividendEligible: boolean;
    bonusEligible: boolean;
    account: ContributorAccount;
    payoutType: DividendCalculationPayoutType;
}

export interface DividendCalculationCandidateResult {
    data: DividendCalculationCandidate[];
    totalSize: number;
    page: number;
}

export const initDividendCalculationCandidate: DividendCalculationCandidate = {
    bonusEligible: false, dividendEligible: false,
    account: undefined,
    payoutType: undefined,
    averageMinimumBalance: 0, totalDividendAmount: 0
};

export const initDividendCalculationCandidates: DividendCalculationCandidate[] = [];

export const initDividendCalculationCandidateResult: DividendCalculationCandidateResult = {
    data: [], totalSize: 0, page: 0
};
