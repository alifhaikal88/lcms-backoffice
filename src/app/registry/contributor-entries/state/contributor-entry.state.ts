import {
    initContributorEntryResultState,
    ContributorEntryResult
} from '@app/shared/models/contributor-entry.model';
import {
    ContributorStatement,
    initContributorStatements
} from "@app/shared/models/contributor-statement.model";

export interface ContributorEntryState {
    contributorEntryResult: ContributorEntryResult;
    contributorStatements: ContributorStatement[];
}


export const initState: ContributorEntryState = {
    contributorEntryResult: initContributorEntryResultState,
    contributorStatements: initContributorStatements
};
