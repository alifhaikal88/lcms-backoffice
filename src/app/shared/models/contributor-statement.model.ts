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

export const initContributorStatement: ContributorStatement = {
    totalAmount: 0,
    contributionCode: null,
};

export const initContributorStatements: ContributorStatement[] = [];

export const initContributorStatementResult: ContributorStatementResult = {
    data: [], totalSize: 0, page: 0
};
