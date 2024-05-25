import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface GazetteDeclarationAccount extends MetaObject{
    account: ContributorAccount;
}

export interface GazetteDeclarationAccountResult {
    data: GazetteDeclarationAccount[];
    totalSize: number;
    page: number;
}

export const initGazetteDeclarationAccount: GazetteDeclarationAccount = {
    account: undefined,
    id: 0
};

export const initGazetteDeclarationAccounts: GazetteDeclarationAccount[] = [];

export const initGazetteDeclarationAccountResult: GazetteDeclarationAccountResult = {
    data: [], totalSize: 0, page: 0
};
