import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedContributorAccountCandidatesSuccessAction
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.action";
import {
    ContributorAccountCandidateState,
    initState
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.state";


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountCandidatesSuccessAction, (state, result) => {
        return {...state, contributorAccountCandidateResult: result};
    }),
);

export function contributorAccountCandidateReducer(state: ContributorAccountCandidateState | undefined, action: Action) {
    return reducer(state, action);
}
