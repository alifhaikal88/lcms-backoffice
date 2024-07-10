import {Action, createReducer, on} from '@ngrx/store';
import {
    countContributorAccountRolloverTaskSuccessAction,
    findArchivedContributorAccountRolloversSuccessAction,
    findAssignedContributorAccountRolloversSuccessAction,
    findContributorAccountRolloverByReferenceNoSuccessAction,
    findContributorAccountRolloverTaskByTaskIdSuccessAction,
    findContributorAccountRolloverTransactionsSuccessAction,
    findPagedContributorAccountRolloversSuccessAction,
    findPooledContributorAccountRolloversSuccessAction,
    loadContributorAccountRolloverAction,
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action';
import {
    ContributorAccountRolloverState,
    initState
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountRolloversSuccessAction, (state, result) => {
        return {...state, contributorAccountRolloverResult: result};
    }),
    on(findAssignedContributorAccountRolloversSuccessAction, (state, result) => {
        return {...state, contributorAccountRolloverTaskResult: result};
    }),
    on(findPooledContributorAccountRolloversSuccessAction, (state, result) => {
        return {...state, contributorAccountRolloverTaskResult: result};
    }),
    on(findArchivedContributorAccountRolloversSuccessAction, (state, result) => {
        return {...state, contributorAccountRolloverRecordResult: result};
    }),
    on(countContributorAccountRolloverTaskSuccessAction, (state, count) => {
        return {...state, contributorAccountRolloverTaskCount: count};
    }),
    on(findContributorAccountRolloverTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributorAccountRolloverTask: result};
    }),
    on(loadContributorAccountRolloverAction, (state, result) => {
        return {...state, contributorAccountRollover: result};
    }),
    on(findContributorAccountRolloverByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributorAccountRollover: result};
    }),
    on(findContributorAccountRolloverTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributorAccountRolloverTransactions:transactions };
    }),
);

export function contributorAccountRolloverReducer(state: ContributorAccountRolloverState | undefined, action: Action) {
    return reducer(state, action);
}
