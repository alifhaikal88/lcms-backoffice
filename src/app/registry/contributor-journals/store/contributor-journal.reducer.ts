import {Action, createReducer, on} from '@ngrx/store';
import {
    initContributorJournalTaskSummary,
} from '@app/shared/models/contributor-journal.model';
import {
    countAssignedContributorJournalSuccessAction,
    countPooledContributorJournalSuccessAction,
    findAssignedContributorJournalsSuccessAction,
    findPagedContributorJournalsSuccessAction,
    findPooledContributorJournalsSuccessAction,
    findRecordContributorJournalsSuccessAction,
    findContributorJournalByReferenceNoSuccessAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    loadContributorJournalAction,
    newContributorJournalTaskAction,
    findContributorJournalEntriesSuccessAction,
    findContributorJournalTransactionsSuccessAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {
    initState,
    ContributorJournalState
} from '@app/registry/contributor-journals/store/contributor-journal.state';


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
    on(countAssignedContributorJournalSuccessAction, (state, {count}) => {
        return {...state, contributorJournalAssignedTaskCount: count};
    }),
    on(countPooledContributorJournalSuccessAction, (state, {count}) => {
        return {...state, contributorJournalPooledTaskCount: count};
    }),
    on(findContributorJournalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributorJournalTask: result};
    }),
    on(loadContributorJournalAction, (state, result) => {
        return {...state, contributorJournal: result};
    }),
    on(newContributorJournalTaskAction, (state, result) => {
        return {...state, contributorJournalTask: initContributorJournalTaskSummary};
    }),
    on(findRecordContributorJournalsSuccessAction, (state, result) => {
        return {...state, contributorJournalRecordResult: result};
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
