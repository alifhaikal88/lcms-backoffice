import {Action, createReducer, on} from '@ngrx/store';
import {
    countContributorJournalTaskSuccessAction,
    findArchivedContributorJournalsSuccessAction,
    findAssignedContributorJournalsSuccessAction,
    findContributorJournalByReferenceNoSuccessAction,
    findContributorJournalEntriesSuccessAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    findContributorJournalTransactionsSuccessAction,
    findPagedContributorJournalsSuccessAction,
    findPooledContributorJournalsSuccessAction,
    loadContributorJournalAction,
} from '@app/accounting/contributor-journals/store/contributor-journal.action';
import {ContributorJournalState, initState} from '@app/accounting/contributor-journals/store/contributor-journal.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorJournalsSuccessAction, (state, result) => {
        return {...state, contributorJournalResult: result};
    }),
    on(findAssignedContributorJournalsSuccessAction, (state, result) => {
        return {...state, contributorJournalTaskResult: result};
    }),
    on(findPooledContributorJournalsSuccessAction, (state, result) => {
        return {...state, contributorJournalTaskResult: result};
    }),
    on(findArchivedContributorJournalsSuccessAction, (state, result) => {
        return {...state, contributorJournalRecordResult: result};
    }),
    on(countContributorJournalTaskSuccessAction, (state, count) => {
        return {...state, contributorJournalTaskCount: count};
    }),
    on(findContributorJournalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributorJournalTask: result};
    }),
    on(loadContributorJournalAction, (state, result) => {
        return {...state, contributorJournal: result};
    }),
    on(findContributorJournalByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributorJournal: result};
    }),
    on(findContributorJournalEntriesSuccessAction, (state, {entries}) => {
        return {...state, contributorJournalEntries:entries };
    }),
    on(findContributorJournalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributorJournalTransactions:transactions };
    }),
);

export function contributorJournalReducer(state: ContributorJournalState | undefined, action: Action) {
    return reducer(state, action);
}
