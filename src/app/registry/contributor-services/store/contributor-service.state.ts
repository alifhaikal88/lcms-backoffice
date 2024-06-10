import {
    ContributorService,
    ContributorServiceResult,
    initContributorService,
    initContributorServiceResult,
    initContributorServices
} from '@app/shared/models/contributor-service.model';
import {ContributorAccount, initContributorAccounts} from "@app/shared/models/contributor-account.model";

export interface ContributorServiceState {
    contributorService: ContributorService;
    contributorServices: ContributorService[];
    contributorServiceResult: ContributorServiceResult;
    predormantContributorServiceResult: ContributorServiceResult;
    dormantContributorServiceResult: ContributorServiceResult;
    contributorServiceChoices: ContributorService[];
    contributorAccounts: ContributorAccount[];
}

export const initState: ContributorServiceState = {
    contributorService: initContributorService,
    contributorServices: initContributorServices,
    contributorServiceResult: initContributorServiceResult,
    predormantContributorServiceResult: initContributorServiceResult,
    dormantContributorServiceResult: initContributorServiceResult,
    contributorServiceChoices: initContributorServices,
    contributorAccounts: initContributorAccounts,
};
