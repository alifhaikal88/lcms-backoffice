import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";

export interface Contribution extends MetaObject {
    batchNo: string;
    armyNo: string;
    paymentNo: string;
    employeeContributionAmount:number;
    employerContributionAmount:number;
    contributionDate: Date | null;
    channel: ContributionChannel;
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
    paymentNo: "",
    channel: undefined,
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


