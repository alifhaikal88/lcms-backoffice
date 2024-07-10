import {
    ContributorService,
    ContributorServiceResult,
    initContributorService,
    initContributorServiceResult,
    initContributorServices
} from '@app/shared/models/contributor-service.model';
import {ContributorAccount, initContributorAccounts} from "@app/shared/models/contributor-account.model";
import {
    ContributorServiceAudit,
    ContributorServiceAuditResult, initContributorServiceAuditResult
} from "@app/shared/models/contributor-service-audit.model";

export interface ContributorServiceState {
    contributorService: ContributorService;
    contributorServices: ContributorService[];
    contributorServiceResult: ContributorServiceResult;
    predormantContributorServiceResult: ContributorServiceResult;
    dormantContributorServiceResult: ContributorServiceResult;
    contributorServiceChoices: ContributorService[];
    contributorAccounts: ContributorAccount[];
    contributorServiceAuditResult: ContributorServiceAuditResult;
}

export const initState: ContributorServiceState = {
    contributorService: initContributorService,
    contributorServices: initContributorServices,
    contributorServiceResult: initContributorServiceResult,
    predormantContributorServiceResult: initContributorServiceResult,
    dormantContributorServiceResult: initContributorServiceResult,
    contributorServiceChoices: initContributorServices,
    contributorAccounts: initContributorAccounts,
    contributorServiceAuditResult: initContributorServiceAuditResult,
};
