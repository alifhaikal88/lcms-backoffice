import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccountRolloverCategory} from "@app/shared/models/contributor-account-rollover-category.enum";


export interface ContributorAccountRolloverTaskStarter {
    source: ContributorAccount;
    target: ContributorAccount;
    contributor: Contributor;
    rolloverCategory: ContributorAccountRolloverCategory;
}

export const initContributorAccountRolloverTaskStarter: ContributorAccountRolloverTaskStarter = {
    contributor: undefined, rolloverCategory: undefined, source: undefined, target: undefined
};

