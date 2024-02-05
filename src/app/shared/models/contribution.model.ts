import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {Contributor} from "@app/shared/models/contributor.model";

export interface Contribution extends MetaObject {
    batchNo: string;
    armyNo: string;
    month: number;
    year: number;
    employeeContributionAmount:number;
    employerContributionAmount:number;
    contributionDate: Date | null;
    channel: ContributionChannel;
    contributor: Contributor | null;
}

export interface ContributionResult {
    data: Contribution[];
    totalSize: number;
    page: number;
}

export const initContributions: Contribution[] = [];

export const initContribution: Contribution = {
    id: undefined,
    label: "",
    armyNo: "",
    batchNo: "",
    month: 0,
    year: 0,
    channel: undefined,
    contributor: undefined,
    contributionDate: undefined,
    createdDate: undefined,
    employeeContributionAmount: 0,
    employerContributionAmount: 0,
    metaState: undefined,
    modifiedDate: undefined,
};

export const initContributionResult: ContributionResult = {
    data: [], totalSize: 0, page: 0
};


