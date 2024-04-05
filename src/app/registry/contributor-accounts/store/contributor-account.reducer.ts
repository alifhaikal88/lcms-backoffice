import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributorAccountByUuidSuccessAction,
    findContributorAccountMonthlyClosingBalancesSuccessAction,
    findContributorAccountYearlyClosingBalancesSuccessAction,
    findCurrentContributorAccountEntriesSuccessAction, findDormantContributorAccountsSuccessAction,
    findPagedContributorAccountsSuccessAction, findPredormantContributorAccountsSuccessAction,
    findYearlyContributorAccountEntriesSuccessAction,
    lookupContributorAccountsSuccessAction
} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {ContributorAccountState, initState} from '@app/registry/contributor-accounts/store/contributor-account.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountsSuccessAction, (state, result) => {
        return {...state, contributorAccountResult: result};
    }),
    on(findPredormantContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, predormantContributorAccounts: accounts};
    }),
    on(findDormantContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, dormantContributorAccounts: accounts};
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
    on(findContributorAccountMonthlyClosingBalancesSuccessAction, (state, {balances}) => {
        return {...state, contributorAccountMonthlyClosingBalances: balances};
    }),
    on(findContributorAccountYearlyClosingBalancesSuccessAction, (state, {balances}) => {
        return {...state, contributorAccountYearlyClosingBalances: balances};
    }),
);

export function contributorAccountReducer(state: ContributorAccountState | undefined, action: Action) {
    return reducer(state, action);
}
