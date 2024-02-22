import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributorAccountByUuidSuccessAction,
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
);

export function contributorAccountReducer(state: ContributorAccountState | undefined, action: Action) {
    return reducer(state, action);
}
