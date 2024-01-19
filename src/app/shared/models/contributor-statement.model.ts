import {ContributionCode} from "@app/shared/models/contribution-code.model";

export interface ContributorStatement {
    totalAmount: number;
    contributionCode: ContributionCode | null;
}

export interface ContributorStatementResult {
    data: ContributorStatement[];
    totalSize: number;
    page: number;
}

export const initContributorStatementState: ContributorStatement = {
    totalAmount: 0,
    contributionCode: null,
};

export const initContributorStatementsState: ContributorStatement[] = [];

export const initContributorStatementResultState: ContributorStatementResult = {
    data: [], totalSize: 0, page: 0
};
