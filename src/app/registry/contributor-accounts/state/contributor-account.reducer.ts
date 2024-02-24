import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributorAccountByUuidSuccessAction, findCurrentContributorAccountEntriesSuccessAction,
    findPagedContributorAccountsSuccessAction
} from '@app/registry/contributor-accounts/state/contributor-account.action';
import {ContributorAccountState, initState} from '@app/registry/contributor-accounts/state/contributor-account.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountsSuccessAction, (state, result) => {
        return {...state, contributorAccountResult: result};
    }),
    on(findContributorAccountByUuidSuccessAction, (state, contributorAccount) => {
        return {...state, contributorAccount};
    }),
    on(findCurrentContributorAccountEntriesSuccessAction, (state, {entries}) => {
        return {...state, currentContributorAccountEntries: entries};
    }),
);

export function contributorAccountReducer(state: ContributorAccountState | undefined, action: Action) {
    return reducer(state, action);
}
