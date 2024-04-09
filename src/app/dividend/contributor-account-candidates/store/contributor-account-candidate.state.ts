import {
    ContributorAccountCandidateResult,
    initContributorAccountCandidateResult
} from "@app/shared/models/contributor-account-candidate.model";

export interface ContributorAccountCandidateState {
    contributorAccountCandidateResult: ContributorAccountCandidateResult;
}

export const initState: ContributorAccountCandidateState = {
    contributorAccountCandidateResult: initContributorAccountCandidateResult,
};
