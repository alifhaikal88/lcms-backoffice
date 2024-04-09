import {MetaObject} from '@app/shared/models/meta-object.model';
import {DividendCalculationPayoutType} from "@app/shared/models/dividend-calculation-payout-type.enum";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface ContributorAccountCandidate extends MetaObject {
    account: ContributorAccount;
    payoutType: DividendCalculationPayoutType;
}

export interface ContributorAccountCandidateResult {
    data: ContributorAccountCandidate[];
    totalSize: number;
    page: number;
}

export const initContributorAccountCandidate: ContributorAccountCandidate = {
    account: undefined,
    payoutType: undefined,
};

export const initContributorAccountCandidates: ContributorAccountCandidate[] = [];

export const initContributorAccountCandidateResult: ContributorAccountCandidateResult = {
    data: [], totalSize: 0, page: 0
};
