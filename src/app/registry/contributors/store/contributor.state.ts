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
import {
    ContributorAudit,
    ContributorAuditResult, initContributorAuditResult,
    initContributorAudits
} from "@app/shared/models/contributor-audit.model";
import {ContributorService, initContributorServices} from "@app/shared/models/contributor-service.model";

export interface ContributorState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorServices: ContributorService[];
    contributorAccounts: ContributorAccount[];
    contributorAuditResult: ContributorAuditResult;
    contributions: Contribution[];
    contributorBeneficiaries: ContributorBeneficiary[];
    contributorChoices: Contributor[];
}

export const initState: ContributorState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorServices: initContributorServices,
    contributorAccounts: initContributorAccounts,
    contributorAuditResult: initContributorAuditResult,
    contributions: initContributions,
    contributorBeneficiaries: initContributorBeneficiaries,
    contributorChoices: initContributors, // lookup
};
