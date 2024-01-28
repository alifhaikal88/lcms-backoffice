import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributionType} from "@app/shared/models/contribution-type.enum";

export interface ContributionCode extends MetaObject {
    code: string;
    description: string;
    contributionType: ContributionType;
}

export interface ContributionCodeResult {
    data: ContributionCode[];
    totalSize: number;
    page: number;
}

export const initContributionCode: ContributionCode = {
    id: undefined,
    code: "",
    description: "",
    label: "",
    contributionType: ContributionType.COMPULSORY,
    metaState: undefined,
    createdDate: undefined,
    modifiedDate: undefined,
};

export const initContributionCodes: ContributionCode[] = [];

export const initContributionCodeResultState: ContributionCodeResult = {
    data: [], totalSize: 0, page: 0
};
