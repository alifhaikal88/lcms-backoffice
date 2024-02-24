import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorAccountAllocation} from "@app/shared/models/contributor-account-allocation.enum";
import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";

export interface ContributorAccountEntry extends MetaObject {
    sourceNo: string;
    debit: number;
    credit: number;
    accountAllocation: ContributorAccountAllocation;
    contributionCode: ContributionCode;
    postedDate: Date | null;
    month: BusinessMonth | null;
}

export interface ContributorAccountEntryResult {
    data: ContributorAccountEntry[];
    totalSize: number;
    page: number;
}

export const initContributorAccountEntries: ContributorAccountEntry[] = [];

export const initContributorAccountEntry: ContributorAccountEntry = {
    sourceNo: "",
    month: undefined,
    contributionCode: undefined,
    accountAllocation: undefined, credit: 0, debit: 0, postedDate: undefined
};

export const initContributorAccountEntryResult: ContributorAccountEntryResult = {
    data: [], totalSize: 0, page: 0
};


