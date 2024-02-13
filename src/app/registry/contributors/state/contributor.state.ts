import {
    initContributorResult,
    initContributor,
    Contributor,
    ContributorResult, initContributors
} from '@app/shared/models/contributor.model';
import {ContributorBeneficiary, initContributorBeneficiaries} from "@app/shared/models/contributor-beneficiary.model";

export interface ContributorState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorBeneficiaries: ContributorBeneficiary[];
    contributorChoices: Contributor[];
}

export const initState: ContributorState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorBeneficiaries: initContributorBeneficiaries,
    contributorChoices: initContributors, // lookup
};
