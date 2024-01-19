import {
    initContributorEntryResultState,
    ContributorEntryResult
} from '@app/shared/models/contributor-entry.model';
import {
    ContributorStatement,
    initContributorStatementsState
} from "@app/shared/models/contributor-statement.model";

export interface ContributorEntryState {
    contributorEntryResult: ContributorEntryResult;
    contributorStatements: ContributorStatement[];
}


export const initState: ContributorEntryState = {
    contributorEntryResult: initContributorEntryResultState,
    contributorStatements: initContributorStatementsState
};
