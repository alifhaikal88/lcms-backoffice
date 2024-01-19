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
    findContributorJournalDocumentsSuccessAction,
    findContributorJournalMaterialsSuccessAction,
    findContributorJournalPhotosSuccessAction, findContributorJournalPlansSuccessAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    findContributorJournalThreadsSuccessAction,
    loadContributorJournalAction,
    newContributorJournalTaskAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {initState, ContributorJournalState} from '@app/registry/contributor-journals/store/contributor-journal.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorJournalsSuccessAction, (state, result) => {
        return {...state, ContributorJournalResult: result};
    }),
    on(findAssignedContributorJournalsSuccessAction, (state, result) => {
        return {...state, ContributorJournalTaskResult: result};
    }),
    on(findPooledContributorJournalsSuccessAction, (state, result) => {
        return {...state, ContributorJournalTaskResult: result};
    }),
    on(countAssignedContributorJournalSuccessAction, (state, {count}) => {
        return {...state, ContributorJournalAssignedTaskCount: count};
    }),
    on(countPooledContributorJournalSuccessAction, (state, {count}) => {
        return {...state, ContributorJournalPooledTaskCount: count};
    }),
    on(findContributorJournalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, ContributorJournalTask: result};
    }),
    on(loadContributorJournalAction, (state, result) => {
        return {...state, ContributorJournal: result};
    }),
    on(newContributorJournalTaskAction, (state, result) => {
        return {...state, ContributorJournalTask: initContributorJournalTaskSummary};
    }),
    on(findRecordContributorJournalsSuccessAction, (state, result) => {
        return {...state, ContributorJournalRecordResult: result};
    }),
    on(findContributorJournalByReferenceNoSuccessAction, (state, result) => {
        return {...state, ContributorJournal: result};
    }),
    on(findContributorJournalThreadsSuccessAction, (state, {threads}) => {
        return {...state, ContributorJournalThreads: threads};
    }),
    on(findContributorJournalMaterialsSuccessAction, (state, {materials}) => {
        return {...state, ContributorJournalMaterials: materials};
    }),
    on(findContributorJournalPlansSuccessAction, (state, {plans}) => {
        return {...state, ContributorJournalPlans: plans};
    }),
    on(findContributorJournalPhotosSuccessAction, (state, {photos}) => {
        return {...state, ContributorJournalPhotos: photos};
    }),
    on(findContributorJournalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, ContributorJournalDocuments: documents};
    }),
);

export function contributorJournalReducer(state: ContributorJournalState | undefined, action: Action) {
    return reducer(state, action);
}
