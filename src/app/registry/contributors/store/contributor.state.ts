import {
    Contributor,
    ContributorResult,
    initContributor,
    initContributorResult,
    initContributors
} from '@app/shared/models/contributor.model';
import {ContributorBeneficiary, initContributorBeneficiaries} from "@app/shared/models/contributor-beneficiary.model";
import {ContributorAccount, initContributorAccounts} from "@app/shared/models/contributor-account.model";
import {Contribution, initContributions} from "@app/shared/models/contribution.model";
import {ContributorAudit, initContributorAudits} from "@app/shared/models/contributor-audit.model";

export interface ContributorState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorAudits: ContributorAudit[];
    contributorAccounts: ContributorAccount[];
    contributions: Contribution[];
    contributorBeneficiaries: ContributorBeneficiary[];
    contributorChoices: Contributor[];
}

export const initState: ContributorState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorAudits: initContributorAudits,
    contributorAccounts: initContributorAccounts,
    contributions: initContributions,
    contributorBeneficiaries: initContributorBeneficiaries,
    contributorChoices: initContributors, // lookup
};
