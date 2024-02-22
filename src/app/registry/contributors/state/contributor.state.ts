import {
    Contributor,
    ContributorResult,
    initContributor,
    initContributorResult,
    initContributors
} from '@app/shared/models/contributor.model';
import {ContributorBeneficiary, initContributorBeneficiaries} from "@app/shared/models/contributor-beneficiary.model";
import {ContributorAccount, initContributorAccounts} from "@app/shared/models/contributor-account.model";

export interface ContributorState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorAccounts: ContributorAccount[];
    contributorBeneficiaries: ContributorBeneficiary[];
    contributorChoices: Contributor[];
}

export const initState: ContributorState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorAccounts: initContributorAccounts,
    contributorBeneficiaries: initContributorBeneficiaries,
    contributorChoices: initContributors, // lookup
};
