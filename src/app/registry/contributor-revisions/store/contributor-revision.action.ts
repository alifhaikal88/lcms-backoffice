import {Action, createAction, props} from '@ngrx/store';
import {
    ContributorRevision,
    ContributorRevisionRecordSummary,
    ContributorRevisionRecordSummaryResult,
    ContributorRevisionResult,
    ContributorRevisionTaskSummary,
    ContributorRevisionTaskSummaryResult
} from '@app/shared/models/contributor-revision.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributorJournal} from "@app/shared/models/contributor-journal.model";
import {ContributorJournalEntry} from "@app/shared/models/contributor-journal-entry.model";
import {
    ADD_CONTRIBUTOR_JOURNAL_ENTRY,
    ADD_CONTRIBUTOR_JOURNAL_ENTRY_ERROR,
    ADD_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS,
    DELETE_CONTRIBUTOR_JOURNAL_ENTRY,
    DELETE_CONTRIBUTOR_JOURNAL_ENTRY_ERROR,
    DELETE_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS,
    FIND_CONTRIBUTOR_JOURNAL_ENTRIES,
    FIND_CONTRIBUTOR_JOURNAL_ENTRIES_ERROR,
    FIND_CONTRIBUTOR_JOURNAL_ENTRIES_SUCCESS,
    UPDATE_CONTRIBUTOR_JOURNAL_ENTRY,
    UPDATE_CONTRIBUTOR_JOURNAL_ENTRY_ERROR,
    UPDATE_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS
} from "@app/registry/contributor-journals/store/contributor-journal.action";
import {ContributorRevisionItem} from "@app/shared/models/contributor-revision-item.model";
import {ContributorRevisionTaskStarter} from "@app/shared/models/contributor-revision-task-starter.model";

export const FIND_ASSIGNED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Assigned ContributorRevisions';
export const FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Assigned ContributorRevisions Success';
export const FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Assigned ContributorRevisions Error';
export const FIND_POOLED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Pooled ContributorRevisions';
export const FIND_POOLED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Pooled ContributorRevisions Success';
export const FIND_POOLED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Pooled ContributorRevisions Error';

export const FIND_RECORD_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Archived ContributorRevisions';
export const FIND_RECORD_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Archived ContributorRevisions Success';
export const FIND_RECORD_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Archived ContributorRevisions Error';

export const FIND_ARCHIVED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Archived ContributorRevisions';
export const FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Archived ContributorRevisions Success';
export const FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Archived ContributorRevisions Error';

export const COUNT_ASSIGNED_CONTRIBUTOR_REVISION = '[ContributorRevision] Count Assigned ContributorRevisions';
export const COUNT_ASSIGNED_CONTRIBUTOR_REVISION_SUCCESS = '[ContributorRevision] Count Assigned ContributorRevisions Success';
export const COUNT_ASSIGNED_CONTRIBUTOR_REVISION_ERROR = '[ContributorRevision] Count Assigned ContributorRevisions Error';
export const COUNT_POOLED_CONTRIBUTOR_REVISION = '[ContributorRevision] Count Pooled ContributorRevisions';
export const COUNT_POOLED_CONTRIBUTOR_REVISION_SUCCESS = '[ContributorRevision] Count Pooled ContributorRevisions Success';
export const COUNT_POOLED_CONTRIBUTOR_REVISION_ERROR = '[ContributorRevision] Count Pooled ContributorRevisions Error';

export const FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID = '[ContributorRevision] Find ContributorRevision Task By Task Id';
export const FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_SUCCESS = '[ContributorRevision] Find ContributorRevision Task By Task Id Success';
export const FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_ERROR = '[ContributorRevision] Find ContributorRevision Task By Task Id Error';
export const FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID = '[ContributorRevision] Find ContributorRevision Record By Record Id';
export const FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_SUCCESS = '[ContributorRevision] Find ContributorRevision Record By Record Id Success';
export const FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_ERROR = '[ContributorRevision] Find ContributorRevision Record By Record Id Error';
export const START_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Start ContributorRevision Task';
export const START_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Start ContributorRevision Task Success';
export const START_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Start ContributorRevision Task Error';
export const CLAIM_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Claim ContributorRevision Task';
export const CLAIM_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Claim ContributorRevision Task Success';
export const RELEASE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Release ContributorRevision Task';
export const RELEASE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Release ContributorRevision Task Success';
export const COMPLETE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Complete ContributorRevision Task';
export const COMPLETE_AND_PRINT_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Complete And Print ContributorRevision Task';
export const COMPLETE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Complete ContributorRevision Task Success';
export const COMPLETE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Complete ContributorRevision Task Error';
export const CANCEL_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Cancel ContributorRevision Task';
export const CANCEL_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Cancel ContributorRevision Task Success';
export const CANCEL_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Cancel ContributorRevision Task Error';
export const REMOVE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Remove ContributorRevision Task';
export const REMOVE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Remove ContributorRevision Task Success';
export const REMOVE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Remove ContributorRevision Task Error';

export const FIND_PAGED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Paged ContributorRevisions';
export const FIND_PAGED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Paged ContributorRevisions Success';
export const FIND_PAGED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Paged ContributorRevisions Error';
export const FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO = '[ContributorRevision] Find Assigned ContributorRevision By Reference No';
export const FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_SUCCESS = '[ContributorRevision] Find Assigned ContributorRevision By Reference No Success';
export const FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_ERROR = '[ContributorRevision] Find Assigned ContributorRevision By Reference No Error';
export const UPDATE_CONTRIBUTOR_REVISION = '[ContributorRevision] Update ContributorRevision';
export const UPDATE_CONTRIBUTOR_REVISION_SUCCESS = '[ContributorRevision] Update ContributorRevision Success';
export const UPDATE_CONTRIBUTOR_REVISION_ERROR = '[ContributorRevision] Update ContributorRevision Error';

export const QUERY_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Query ContributorRevision task';
export const QUERY_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Query ContributorRevision task success';
export const QUERY_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Query ContributorRevision task error';
export const NEW_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] New ContributorRevision';
export const RELOAD_CONTRIBUTOR_REVISION_PAGE = '[ContributorRevision] Reload ContributorRevision page';
export const LOAD_CONTRIBUTOR_REVISION = '[ContributorRevision] Load ContributorRevision';
export const RESET_CONTRIBUTOR_REVISION = '[ContributorRevision] Reset ContributorRevision';

// item
// entry
export const FIND_CONTRIBUTOR_REVISION_ITEMS = '[ContributorJournal] Find ContributorRevision Item';
export const FIND_CONTRIBUTOR_REVISION_ITEMS_SUCCESS = '[ContributorJournal] Find ContributorRevision Item  Success';
export const FIND_CONTRIBUTOR_REVISION_ITEMS_ERROR = '[ContributorJournal] Find ContributorRevision Item  Error';
export const ADD_CONTRIBUTOR_REVISION_ITEM = '[ContributorJournal] Add ContributorRevision Item';
export const ADD_CONTRIBUTOR_REVISION_ITEM_SUCCESS = '[ContributorJournal] Add ContributorRevision Item  Success';
export const ADD_CONTRIBUTOR_REVISION_ITEM_ERROR = '[ContributorJournal] Add ContributorRevision Item  Error';
export const UPDATE_CONTRIBUTOR_REVISION_ITEM = '[ContributorJournal] Update ContributorRevision Item';
export const UPDATE_CONTRIBUTOR_REVISION_ITEM_SUCCESS = '[ContributorJournal] Update ContributorRevision Item  Success';
export const UPDATE_CONTRIBUTOR_REVISION_ITEM_ERROR = '[ContributorJournal] Update ContributorRevision Item  Error';
export const DELETE_CONTRIBUTOR_REVISION_ITEM = '[ContributorJournal] Delete ContributorRevision Item';
export const DELETE_CONTRIBUTOR_REVISION_ITEM_SUCCESS = '[ContributorJournal] Delete ContributorRevision Item  Success';
export const DELETE_CONTRIBUTOR_REVISION_ITEM_ERROR = '[ContributorJournal] Delete ContributorRevision Item  Error';


export const findContributorRevisionByReferenceNoAction = createAction(
    FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributorRevisionByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_SUCCESS,
    props<ContributorRevision>());

export const findContributorRevisionByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordContributorRevisionsAction = createAction(
    FIND_RECORD_CONTRIBUTOR_REVISIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordContributorRevisionsSuccessAction = createAction(
    FIND_RECORD_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionRecordSummaryResult>());

export const findRecordContributorRevisionsErrorAction = createAction(
    FIND_RECORD_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findAssignedContributorRevisionsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_REVISIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributorRevisionsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionTaskSummaryResult>());

export const findAssignedContributorRevisionsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findPooledContributorRevisionsAction = createAction(
    FIND_POOLED_CONTRIBUTOR_REVISIONS,
    props<{ filter: string, page: number }>());

export const findPooledContributorRevisionsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionTaskSummaryResult>());

export const findPooledContributorRevisionsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findArchivedContributorRevisionsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_REVISIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedContributorRevisionsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionRecordSummaryResult>());

export const findArchivedContributorRevisionsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const countAssignedContributorRevisionAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTOR_REVISION);

export const countAssignedContributorRevisionSuccessAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTOR_REVISION_SUCCESS,
    props<{ count: number }>());

export const countAssignedContributorRevisionErrorAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTOR_REVISION_ERROR,
    props<ApplicationError>());

export const countPooledContributorRevisionAction = createAction(
    COUNT_POOLED_CONTRIBUTOR_REVISION);

export const countPooledContributorRevisionSuccessAction = createAction(
    COUNT_POOLED_CONTRIBUTOR_REVISION_SUCCESS,
    props<{ count: number }>());

export const countPooledContributorRevisionErrorAction = createAction(
    COUNT_POOLED_CONTRIBUTOR_REVISION_ERROR,
    props<ApplicationError>());

export const findPagedContributorRevisionsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_REVISIONS,
    props<{ filter: string, page: number }>());

export const findPagedContributorRevisionsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionResult>());

export const findPagedContributorRevisionsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findContributorRevisionTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributorRevisionTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_SUCCESS,
    props<ContributorRevisionTaskSummary>());

export const findContributorRevisionTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributorRevisionRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributorRevisionRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributorRevisionRecordSummary>());

export const findContributorRevisionRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributorRevisionTaskAction = createAction(
    CLAIM_CONTRIBUTOR_REVISION_TASK,
    props<{ taskIds: string[] }>());

export const claimContributorRevisionTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseContributorRevisionTaskAction = createAction(
    RELEASE_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string }>());

export const releaseContributorRevisionTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorRevisionTaskAction = createAction(
    COMPLETE_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string }>());

export const completeContributorRevisionTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorRevisionTaskAction = createAction(
    CANCEL_CONTRIBUTOR_REVISION_TASK,
    props<ContributorRevisionTaskSummary>());

export const cancelContributorRevisionTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorRevisionTaskErrorAction = createAction(
    CANCEL_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const startContributorRevisionTaskAction = createAction(
    START_CONTRIBUTOR_REVISION_TASK,
    props<ContributorRevisionTaskStarter>());

export const startContributorRevisionTaskSuccessAction = createAction(
    START_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributorRevisionTaskErrorAction = createAction(
    START_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const updateContributorRevisionAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION,
    props<ContributorRevision>());

export const updateContributorRevisionSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_SUCCESS,
    props<ContributorRevision>());

export const updateContributorRevisionErrorAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_ERROR,
    props<ApplicationError>());

export const removeContributorRevisionTaskAction = createAction(
    REMOVE_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributorRevisionTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributorRevisionTaskErrorAction = createAction(
    REMOVE_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const queryContributorRevisionTaskAction = createAction(
    QUERY_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributorRevisionTaskSuccessAction = createAction(
    QUERY_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributorRevisionTaskErrorAction = createAction(
    QUERY_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const newContributorRevisionTaskAction = createAction(
    NEW_CONTRIBUTOR_REVISION_TASK);

export const reloadContributorRevisionPageAction = createAction(
    RELOAD_CONTRIBUTOR_REVISION_PAGE);

export const loadContributorRevisionAction = createAction(
    LOAD_CONTRIBUTOR_REVISION,
    props<ContributorRevision>());

export const resetContributorRevisionAction = createAction(
    RESET_CONTRIBUTOR_REVISION);

//  item

export const findContributorRevisionItemsAction = createAction(
    FIND_CONTRIBUTOR_REVISION_ITEMS,
    props<ContributorRevision>());

export const findContributorRevisionItemsSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_ITEMS_SUCCESS,
    props<{ items: ContributorRevisionItem[] }>());

export const findContributorRevisionItemsErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_ITEMS_ERROR,
    props<ApplicationError>());

export const addContributorRevisionItemAction = createAction(
    ADD_CONTRIBUTOR_REVISION_ITEM,
    props<{ revision: ContributorRevision, item: ContributorRevisionItem }>());

export const addContributorRevisionItemSuccessAction = createAction(
    ADD_CONTRIBUTOR_REVISION_ITEM_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorRevisionItemErrorAction = createAction(
    ADD_CONTRIBUTOR_REVISION_ITEM_ERROR,
    props<ApplicationError>());

export const updateContributorRevisionItemAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_ITEM,
    props<{ revision: ContributorRevision, item: ContributorRevisionItem }>());

export const updateContributorRevisionItemSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_ITEM_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorRevisionItemErrorAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_ITEM_ERROR,
    props<ApplicationError>());

export const deleteContributorRevisionItemAction = createAction(
    DELETE_CONTRIBUTOR_REVISION_ITEM,
    props<{ revision: ContributorRevision, item: ContributorRevisionItem }>());

export const deleteContributorRevisionItemSuccessAction = createAction(
    DELETE_CONTRIBUTOR_REVISION_ITEM_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorRevisionItemErrorAction = createAction(
    DELETE_CONTRIBUTOR_REVISION_ITEM_ERROR,
    props<ApplicationError>());
