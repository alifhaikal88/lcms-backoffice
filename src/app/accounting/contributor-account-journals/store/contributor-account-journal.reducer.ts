import {Action, createReducer, on} from '@ngrx/store';
import {
    countContributorAccountJournalTaskSuccessAction,
    findArchivedContributorAccountJournalsSuccessAction,
    findAssignedContributorAccountJournalsSuccessAction,
    findContributorAccountJournalByReferenceNoSuccessAction,
    findContributorAccountJournalEntriesSuccessAction,
    findContributorAccountJournalTaskByTaskIdSuccessAction,
    findContributorAccountJournalTransactionsSuccessAction,
    findPagedContributorAccountJournalsSuccessAction,
    findPooledContributorAccountJournalsSuccessAction,
    loadContributorAccountJournalAction,
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.action';
import {
    ContributorAccountJournalState,
    initState
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorAccountJournalsSuccessAction, (state, result) => {
        return {...state, contributorAccountJournalResult: result};
    }),
    on(findAssignedContributorAccountJournalsSuccessAction, (state, result) => {
        return {...state, contributorAccountJournalTaskResult: result};
    }),
    on(findPooledContributorAccountJournalsSuccessAction, (state, result) => {
        return {...state, contributorAccountJournalTaskResult: result};
    }),
    on(findArchivedContributorAccountJournalsSuccessAction, (state, result) => {
        return {...state, contributorAccountJournalRecordResult: result};
    }),
    on(countContributorAccountJournalTaskSuccessAction, (state, count) => {
        return {...state, contributorAccountJournalTaskCount: count};
    }),
    on(findContributorAccountJournalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributorAccountJournalTask: result};
    }),
    on(loadContributorAccountJournalAction, (state, result) => {
        return {...state, contributorAccountJournal: result};
    }),
    on(findContributorAccountJournalByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributorAccountJournal: result};
    }),
    on(findContributorAccountJournalEntriesSuccessAction, (state, {entries}) => {
        return {...state, contributorAccountJournalEntries:entries };
    }),
    on(findContributorAccountJournalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributorAccountJournalTransactions:transactions };
    }),
);

export function contributorAccountJournalReducer(state: ContributorAccountJournalState | undefined, action: Action) {
    return reducer(state, action);
}
