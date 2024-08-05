import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributionType} from "@app/shared/models/contribution-type.enum";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributionCode extends MetaObject {
    code: string;
    legacyCode: string;
    description: string;
    contributionType: ContributionType;
    accountCode: AccountCode | null;
}

export interface ContributionCodeResult {
    data: ContributionCode[];
    totalSize: number;
    page: number;
}

export const initContributionCode: ContributionCode = {
    legacyCode: "",
    id: undefined,
    code: "",
    description: "",
    label: "",
    contributionType: ContributionType.OPENING_BALANCE,
    accountCode: null,
    metaState: undefined,
    createdDate: undefined,
    modifiedDate: undefined
};

export const initContributionCodes: ContributionCode[] = [];

export const initContributionCodeResult: ContributionCodeResult = {
    data: [], totalSize: 0, page: 0
};
