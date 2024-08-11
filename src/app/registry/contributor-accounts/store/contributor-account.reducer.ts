import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributionInstructionsSuccessAction,
    findContributorAccountByUuidAction,
    findContributorAccountByUuidSuccessAction,
    findContributorAccountMonthlyClosingBalancesSuccessAction,
    findContributorAccountYearlyClosingBalancesSuccessAction,
    findCurrentContributorAccountEntriesSuccessAction, findPagedContributorAccountAuditsSuccessAction,
    findPagedContributorAccountsSuccessAction,
    findPagedDormantContributorAccountsSuccessAction,
    findPagedPredormantContributorAccountsSuccessAction,
    findWithdrawalsSuccessAction,
    findYearlyContributorAccountEntriesSuccessAction,
    lookupContributorAccountsSuccessAction
} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {ContributorAccountState, initState} from '@app/registry/contributor-accounts/store/contributor-account.state';
import {initContributorAccount} from "@app/shared/models/contributor-account.model";


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountsSuccessAction, (state, result) => {
        return {...state, contributorAccountResult: result};
    }),
    on(findPagedPredormantContributorAccountsSuccessAction, (state, result) => {
        return {...state, predormantContributorAccountResult: result};
    }),
    on(findPagedDormantContributorAccountsSuccessAction, (state, result) => {
        return {...state, dormantContributorAccountResult: result};
    }),
    on(findContributorAccountByUuidAction, (state) => {
        return {...state, contributorAccount: initContributorAccount};
    }),
    on(findContributorAccountByUuidSuccessAction, (state, contributorAccount) => {
        return {...state, contributorAccount: contributorAccount};
    }),
    on(lookupContributorAccountsSuccessAction, (state, {choices}) => {
        return {...state, contributorAccountChoices: choices};
    }),
    on(findPagedContributorAccountAuditsSuccessAction, (state, result) => {
        return {...state, contributorAccountAuditResult: result};
    }),
    on(findWithdrawalsSuccessAction, (state, {withdrawals}) => {
        return {...state, withdrawals: withdrawals};
    }),
    on(findContributionInstructionsSuccessAction, (state, {instructions}) => {
        return {...state, contributionInstructions: instructions};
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
