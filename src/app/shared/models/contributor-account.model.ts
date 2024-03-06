import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccountType} from "@app/shared/models/contributor-account-type.enum";
import {PositionCode} from "@app/shared/models/position-code.model";
import {ContributorServiceExtension} from "@app/shared/models/contributor-service-extension.enum";

export interface ContributorAccount extends MetaObject {
    uuid: string;
    accountNo: string;
    armyNo: string;
    accountType: ContributorAccountType;
    accountStatus: ContributorAccountStatus;
    startDate: Date | null;
    endDate: Date | null;
    contributor: Contributor | null;
    positionCode: PositionCode;
    serviceExtension: ContributorServiceExtension;

    // transient
    currentOpeningBalance: number;
    currentBalance: number;
}

export interface ContributorAccountResult {
    data: ContributorAccount[];
    totalSize: number;
    page: number;
}

export const initContributorAccounts: ContributorAccount[] = [];

export const initContributorAccount: ContributorAccount = {
    currentBalance: 0, currentOpeningBalance: 0,
    positionCode: undefined, serviceExtension: undefined,
    accountType: undefined,
    accountNo: "",
    accountStatus: undefined,
    armyNo: "",
    contributor: undefined,
    createdDate: undefined,
    endDate: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    startDate: undefined,
    uuid: ""
};

export const initContributorAccountResult: ContributorAccountResult = {
    data: [], totalSize: 0, page: 0
};


