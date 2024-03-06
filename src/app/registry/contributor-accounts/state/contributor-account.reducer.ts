import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributorAccountByUuidSuccessAction,
    findCurrentContributorAccountEntriesSuccessAction,
    findPagedContributorAccountsSuccessAction,
    findYearlyContributorAccountEntriesSuccessAction,
    lookupContributorAccountsSuccessAction
} from '@app/registry/contributor-accounts/state/contributor-account.action';
import {ContributorAccountState, initState} from '@app/registry/contributor-accounts/state/contributor-account.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountsSuccessAction, (state, result) => {
        return {...state, contributorAccountResult: result};
    }),
    on(findContributorAccountByUuidSuccessAction, (state, contributorAccount) => {
        return {...state, contributorAccount: contributorAccount};
    }),
    on(lookupContributorAccountsSuccessAction, (state, {choices}) => {
        return {...state, contributorAccountChoices: choices};
    }),
    on(findCurrentContributorAccountEntriesSuccessAction, (state, {entries}) => {
        return {...state, currentContributorAccountEntries: entries};
    }),
    on(findYearlyContributorAccountEntriesSuccessAction, (state, {entries}) => {
        return {...state, yearlyContributorAccountEntries: entries};
    }),
);

export function contributorAccountReducer(state: ContributorAccountState | undefined, action: Action) {
    return reducer(state, action);
}
