import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributionCode} from "@app/shared/models/contribution-code.model";

export interface Contribution extends MetaObject {
    batchNo: string;
    militaryId: string;
    month: number;
    year: number;
    employeeAmount:number;
    employerAmount:number;
    contributionDate: Date | null;
    channel: ContributionChannel;
    contributor: Contributor | null;
    employeeContributionCode: ContributionCode | null;
    employerContributionCode: ContributionCode | null;
}

export interface ContributionResult {
    data: Contribution[];
    totalSize: number;
    page: number;
}

export const initContributions: Contribution[] = [];

export const initContribution: Contribution = {
    employeeContributionCode: undefined, employerContributionCode: undefined,
    id: undefined,
    label: "",
    militaryId: "",
    batchNo: "",
    month: 0,
    year: 0,
    channel: undefined,
    contributor: undefined,
    contributionDate: undefined,
    createdDate: undefined,
    employeeAmount: 0,
    employerAmount: 0,
    metaState: undefined,
    modifiedDate: undefined
};

export const initContributionResult: ContributionResult = {
    data: [], totalSize: 0, page: 0
};


