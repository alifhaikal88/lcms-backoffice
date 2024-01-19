import {Action, createAction, props} from '@ngrx/store';
import {
    ContributorJournal,
    ContributorJournalRecordSummary,
    ContributorJournalRecordSummaryResult,
    ContributorJournalResult,
    ContributorJournalTaskSummary,
    ContributorJournalTaskSummaryResult
} from '@app/shared/models/contributor-journal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributorJournalThread} from '@app/shared/models/contributor-journal-thread.model';
import {ContributorJournalMaterial} from '@app/shared/models/contributor-journal-material.model';
import {ContributorJournalAssigner} from "@app/shared/models/contributor-journal-assigner.model";
import {ContributorJournalReassigner} from "@app/shared/models/contributor-journal-reassigner.model";
import {ContributorJournalPhoto} from "@app/shared/models/contributor-journal-photo.model";
import {ContributorJournalOpener} from "@app/shared/models/contributor-journal-opener.model";
import {ContributorJournalCloser} from "@app/shared/models/contributor-journal-closer.model";
import {ContributorJournalThreadPoster} from "@app/shared/models/contributor-journal-thread-poster.model";
import {ContributorJournalDocument} from "@app/shared/models/contributor-journal-document.model";
import {ContributorJournalPlan} from "@app/shared/models/contributor-journal-plan.model";

export const FIND_ASSIGNED_WORK_ORDERS = '[ContributorJournal] Find Assigned ContributorJournals';
export const FIND_ASSIGNED_WORK_ORDERS_SUCCESS = '[ContributorJournal] Find Assigned ContributorJournals Success';
export const FIND_ASSIGNED_WORK_ORDERS_ERROR = '[ContributorJournal] Find Assigned ContributorJournals Error';
export const FIND_POOLED_WORK_ORDERS = '[ContributorJournal] Find Pooled ContributorJournals';
export const FIND_POOLED_WORK_ORDERS_SUCCESS = '[ContributorJournal] Find Pooled ContributorJournals Success';
export const FIND_POOLED_WORK_ORDERS_ERROR = '[ContributorJournal] Find Pooled ContributorJournals Error';

export const FIND_RECORD_WORK_ORDERS = '[ContributorJournal] Find Archived ContributorJournals';
export const FIND_RECORD_WORK_ORDERS_SUCCESS = '[ContributorJournal] Find Archived ContributorJournals Success';
export const FIND_RECORD_WORK_ORDERS_ERROR = '[ContributorJournal] Find Archived ContributorJournals Error';

export const FIND_ARCHIVED_WORK_ORDERS = '[ContributorJournal] Find Archived ContributorJournals';
export const FIND_ARCHIVED_WORK_ORDERS_SUCCESS = '[ContributorJournal] Find Archived ContributorJournals Success';
export const FIND_ARCHIVED_WORK_ORDERS_ERROR = '[ContributorJournal] Find Archived ContributorJournals Error';

export const COUNT_ASSIGNED_WORK_ORDER = '[ContributorJournal] Count Assigned ContributorJournals';
export const COUNT_ASSIGNED_WORK_ORDER_SUCCESS = '[ContributorJournal] Count Assigned ContributorJournals Success';
export const COUNT_ASSIGNED_WORK_ORDER_ERROR = '[ContributorJournal] Count Assigned ContributorJournals Error';
export const COUNT_POOLED_WORK_ORDER = '[ContributorJournal] Count Pooled ContributorJournals';
export const COUNT_POOLED_WORK_ORDER_SUCCESS = '[ContributorJournal] Count Pooled ContributorJournals Success';
export const COUNT_POOLED_WORK_ORDER_ERROR = '[ContributorJournal] Count Pooled ContributorJournals Error';

export const FIND_WORK_ORDER_TASK_BY_TASK_ID = '[ContributorJournal] Find ContributorJournal Task By Task Id';
export const FIND_WORK_ORDER_TASK_BY_TASK_ID_SUCCESS = '[ContributorJournal] Find ContributorJournal Task By Task Id Success';
export const FIND_WORK_ORDER_TASK_BY_TASK_ID_ERROR = '[ContributorJournal] Find ContributorJournal Task By Task Id Error';
export const FIND_WORK_ORDER_RECORD_BY_RECORD_ID = '[ContributorJournal] Find ContributorJournal Record By Record Id';
export const FIND_WORK_ORDER_RECORD_BY_RECORD_ID_SUCCESS = '[ContributorJournal] Find ContributorJournal Record By Record Id Success';
export const FIND_WORK_ORDER_RECORD_BY_RECORD_ID_ERROR = '[ContributorJournal] Find ContributorJournal Record By Record Id Error';
export const START_WORK_ORDER_TASK = '[ContributorJournal] Start ContributorJournal Task';
export const START_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Start ContributorJournal Task Success';
export const START_WORK_ORDER_TASK_ERROR = '[ContributorJournal] Start ContributorJournal Task Error';
export const CLAIM_WORK_ORDER_TASK = '[ContributorJournal] Claim ContributorJournal Task';
export const CLAIM_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Claim ContributorJournal Task Success';
export const RELEASE_WORK_ORDER_TASK = '[ContributorJournal] Release ContributorJournal Task';
export const RELEASE_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Release ContributorJournal Task Success';
export const COMPLETE_WORK_ORDER_TASK = '[ContributorJournal] Complete ContributorJournal Task';
export const COMPLETE_AND_PRINT_WORK_ORDER_TASK = '[ContributorJournal] Complete And Print ContributorJournal Task';
export const COMPLETE_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Complete ContributorJournal Task Success';
export const COMPLETE_WORK_ORDER_TASK_ERROR = '[ContributorJournal] Complete ContributorJournal Task Error';
export const CANCEL_WORK_ORDER_TASK = '[ContributorJournal] Cancel ContributorJournal Task';
export const CANCEL_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Cancel ContributorJournal Task Success';
export const CANCEL_WORK_ORDER_TASK_ERROR = '[ContributorJournal] Cancel ContributorJournal Task Error';
export const REMOVE_WORK_ORDER_TASK = '[ContributorJournal] Remove ContributorJournal Task';
export const REMOVE_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Remove ContributorJournal Task Success';
export const REMOVE_WORK_ORDER_TASK_ERROR = '[ContributorJournal] Remove ContributorJournal Task Error';

export const FIND_PAGED_WORK_ORDERS = '[ContributorJournal] Find Paged ContributorJournals';
export const FIND_PAGED_WORK_ORDERS_SUCCESS = '[ContributorJournal] Find Paged ContributorJournals Success';
export const FIND_PAGED_WORK_ORDERS_ERROR = '[ContributorJournal] Find Paged ContributorJournals Error';
export const FIND_WORK_ORDER_BY_REFERENCE_NO = '[ContributorJournal] Find Assigned ContributorJournal By Reference No';
export const FIND_WORK_ORDER_BY_REFERENCE_NO_SUCCESS = '[ContributorJournal] Find Assigned ContributorJournal By Reference No Success';
export const FIND_WORK_ORDER_BY_REFERENCE_NO_ERROR = '[ContributorJournal] Find Assigned ContributorJournal By Reference No Error';
export const UPDATE_WORK_ORDER = '[ContributorJournal] Update ContributorJournal';
export const UPDATE_WORK_ORDER_SUCCESS = '[ContributorJournal] Update ContributorJournal Success';
export const UPDATE_WORK_ORDER_ERROR = '[ContributorJournal] Update ContributorJournal Error';

export const QUERY_WORK_ORDER_TASK = '[ContributorJournal] Query ContributorJournal task';
export const QUERY_WORK_ORDER_TASK_SUCCESS = '[ContributorJournal] Query ContributorJournal task success';
export const QUERY_WORK_ORDER_TASK_ERROR = '[ContributorJournal] Query ContributorJournal task error';
export const NEW_WORK_ORDER_TASK = '[ContributorJournal] New ContributorJournal';
export const RELOAD_WORK_ORDER_PAGE = '[ContributorJournal] Reload ContributorJournal page';
export const LOAD_WORK_ORDER = '[ContributorJournal] Load ContributorJournal';
export const RESET_WORK_ORDER = '[ContributorJournal] Reset ContributorJournal';
export const OPEN_WORK_ORDER = '[ContributorJournal] Open ContributorJournal';
export const OPEN_WORK_ORDER_SUCCESS = '[ContributorJournal] Open ContributorJournal Success';
export const OPEN_WORK_ORDER_ERROR = '[ContributorJournal] Open ContributorJournal Error';
export const CLOSE_WORK_ORDER = '[ContributorJournal] Close ContributorJournal';
export const CLOSE_WORK_ORDER_SUCCESS = '[ContributorJournal] Close ContributorJournal Success';
export const CLOSE_WORK_ORDER_ERROR = '[ContributorJournal] Close ContributorJournal Error';
export const ASSIGN_WORK_ORDER = '[ContributorJournal] Assign ContributorJournal';
export const ASSIGN_WORK_ORDER_SUCCESS = '[ContributorJournal] Assign ContributorJournal Success';
export const ASSIGN_WORK_ORDER_ERROR = '[ContributorJournal] Assign ContributorJournal Error';
export const REASSIGN_WORK_ORDER = '[ContributorJournal] Reassign ContributorJournal';
export const REASSIGN_WORK_ORDER_SUCCESS = '[ContributorJournal] Reassign ContributorJournal Success';
export const REASSIGN_WORK_ORDER_ERROR = '[ContributorJournal] Reassign ContributorJournal Error';
export const POST_WORK_ORDER_THREAD = '[ContributorJournal] Post ContributorJournal';
export const POST_WORK_ORDER_THREAD_SUCCESS = '[ContributorJournal] Post ContributorJournal Thread Success';
export const POST_WORK_ORDER_THREAD_ERROR = '[ContributorJournal] Post ContributorJournal Thread Error';

// material, plan, thread, attachments
export const FIND_WORK_ORDER_THREADS = '[ContributorJournal] Find ContributorJournal Thread';
export const FIND_WORK_ORDER_THREADS_SUCCESS = '[ContributorJournal] Find ContributorJournal Thread  Success';
export const FIND_WORK_ORDER_THREADS_ERROR = '[ContributorJournal] Find ContributorJournal Thread  Error';
export const ADD_WORK_ORDER_THREAD = '[ContributorJournal] Add ContributorJournal Thread';
export const ADD_WORK_ORDER_THREAD_SUCCESS = '[ContributorJournal] Add ContributorJournal Thread  Success';
export const ADD_WORK_ORDER_THREAD_ERROR = '[ContributorJournal] Add ContributorJournal Thread  Error';
export const UPDATE_WORK_ORDER_THREAD = '[ContributorJournal] Update ContributorJournal Thread';
export const UPDATE_WORK_ORDER_THREAD_SUCCESS = '[ContributorJournal] Update ContributorJournal Thread  Success';
export const UPDATE_WORK_ORDER_THREAD_ERROR = '[ContributorJournal] Update ContributorJournal Thread  Error';
export const DELETE_WORK_ORDER_THREAD = '[ContributorJournal] Delete ContributorJournal Thread';
export const DELETE_WORK_ORDER_THREAD_SUCCESS = '[ContributorJournal] Delete ContributorJournal Thread  Success';
export const DELETE_WORK_ORDER_THREAD_ERROR = '[ContributorJournal] Delete ContributorJournal Thread  Error';
export const FIND_WORK_ORDER_MATERIALS = '[ContributorJournal] Find ContributorJournal Material';
export const FIND_WORK_ORDER_MATERIALS_SUCCESS = '[ContributorJournal] Find ContributorJournal Material  Success';
export const FIND_WORK_ORDER_MATERIALS_ERROR = '[ContributorJournal] Find ContributorJournal Material  Error';
export const ADD_WORK_ORDER_MATERIAL = '[ContributorJournal] Add ContributorJournal Material';
export const ADD_WORK_ORDER_MATERIAL_SUCCESS = '[ContributorJournal] Add ContributorJournal Material  Success';
export const ADD_WORK_ORDER_MATERIAL_ERROR = '[ContributorJournal] Add ContributorJournal Material  Error';
export const UPDATE_WORK_ORDER_MATERIAL = '[ContributorJournal] Update ContributorJournal Material';
export const UPDATE_WORK_ORDER_MATERIAL_SUCCESS = '[ContributorJournal] Update ContributorJournal Material  Success';
export const UPDATE_WORK_ORDER_MATERIAL_ERROR = '[ContributorJournal] Update ContributorJournal Material  Error';
export const DELETE_WORK_ORDER_MATERIAL = '[ContributorJournal] Delete ContributorJournal Material';
export const DELETE_WORK_ORDER_MATERIAL_SUCCESS = '[ContributorJournal] Delete ContributorJournal Material  Success';
export const DELETE_WORK_ORDER_MATERIAL_ERROR = '[ContributorJournal] Delete ContributorJournal Material  Error';
export const FIND_WORK_ORDER_PLANS = '[ContributorJournal] Find ContributorJournal Plan';
export const FIND_WORK_ORDER_PLANS_SUCCESS = '[ContributorJournal] Find ContributorJournal Plan  Success';
export const FIND_WORK_ORDER_PLANS_ERROR = '[ContributorJournal] Find ContributorJournal Plan  Error';
export const ADD_WORK_ORDER_PLAN = '[ContributorJournal] Add ContributorJournal Plan';
export const ADD_WORK_ORDER_PLAN_SUCCESS = '[ContributorJournal] Add ContributorJournal Plan  Success';
export const ADD_WORK_ORDER_PLAN_ERROR = '[ContributorJournal] Add ContributorJournal Plan  Error';
export const UPDATE_WORK_ORDER_PLAN = '[ContributorJournal] Update ContributorJournal Plan';
export const UPDATE_WORK_ORDER_PLAN_SUCCESS = '[ContributorJournal] Update ContributorJournal Plan  Success';
export const UPDATE_WORK_ORDER_PLAN_ERROR = '[ContributorJournal] Update ContributorJournal Plan  Error';
export const DELETE_WORK_ORDER_PLAN = '[ContributorJournal] Delete ContributorJournal Plan';
export const DELETE_WORK_ORDER_PLAN_SUCCESS = '[ContributorJournal] Delete ContributorJournal Plan  Success';
export const DELETE_WORK_ORDER_PLAN_ERROR = '[ContributorJournal] Delete ContributorJournal Plan  Error';
export const FIND_WORK_ORDER_PHOTOS = '[ContributorJournal] Find ContributorJournal Photo';
export const FIND_WORK_ORDER_PHOTOS_SUCCESS = '[ContributorJournal] Find ContributorJournal Photo  Success';
export const FIND_WORK_ORDER_PHOTOS_ERROR = '[ContributorJournal] Find ContributorJournal Photo  Error';
export const ADD_WORK_ORDER_PHOTO = '[ContributorJournal] Add ContributorJournal Photo';
export const ADD_WORK_ORDER_PHOTO_SUCCESS = '[ContributorJournal] Add ContributorJournal Photo  Success';
export const ADD_WORK_ORDER_PHOTO_ERROR = '[ContributorJournal] Add ContributorJournal Photo  Error';
export const UPDATE_WORK_ORDER_PHOTO = '[ContributorJournal] Update ContributorJournal Photo';
export const UPDATE_WORK_ORDER_PHOTO_SUCCESS = '[ContributorJournal] Update ContributorJournal Photo  Success';
export const UPDATE_WORK_ORDER_PHOTO_ERROR = '[ContributorJournal] Update ContributorJournal Photo  Error';
export const DELETE_WORK_ORDER_PHOTO = '[ContributorJournal] Delete ContributorJournal Photo';
export const DELETE_WORK_ORDER_PHOTO_SUCCESS = '[ContributorJournal] Delete ContributorJournal Photo  Success';
export const DELETE_WORK_ORDER_PHOTO_ERROR = '[ContributorJournal] Delete ContributorJournal Photo  Error';
export const FIND_WORK_ORDER_DOCUMENTS = '[ContributorJournal] Find ContributorJournal Document';
export const FIND_WORK_ORDER_DOCUMENTS_SUCCESS = '[ContributorJournal] Find ContributorJournal Document  Success';
export const FIND_WORK_ORDER_DOCUMENTS_ERROR = '[ContributorJournal] Find ContributorJournal Document  Error';
export const ADD_WORK_ORDER_DOCUMENT = '[ContributorJournal] Add ContributorJournal Document';
export const ADD_WORK_ORDER_DOCUMENT_SUCCESS = '[ContributorJournal] Add ContributorJournal Document  Success';
export const ADD_WORK_ORDER_DOCUMENT_ERROR = '[ContributorJournal] Add ContributorJournal Document  Error';
export const UPDATE_WORK_ORDER_DOCUMENT = '[ContributorJournal] Update ContributorJournal Document';
export const UPDATE_WORK_ORDER_DOCUMENT_SUCCESS = '[ContributorJournal] Update ContributorJournal Document  Success';
export const UPDATE_WORK_ORDER_DOCUMENT_ERROR = '[ContributorJournal] Update ContributorJournal Document  Error';
export const DELETE_WORK_ORDER_DOCUMENT = '[ContributorJournal] Delete ContributorJournal Document';
export const DELETE_WORK_ORDER_DOCUMENT_SUCCESS = '[ContributorJournal] Delete ContributorJournal Document  Success';
export const DELETE_WORK_ORDER_DOCUMENT_ERROR = '[ContributorJournal] Delete ContributorJournal Document  Error';


export const findContributorJournalByReferenceNoAction = createAction(
    FIND_WORK_ORDER_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributorJournalByReferenceNoSuccessAction = createAction(
    FIND_WORK_ORDER_BY_REFERENCE_NO_SUCCESS,
    props<ContributorJournal>());

export const findContributorJournalByReferenceNoErrorAction = createAction(
    FIND_WORK_ORDER_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordContributorJournalsAction = createAction(
    FIND_RECORD_WORK_ORDERS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordContributorJournalsSuccessAction = createAction(
    FIND_RECORD_WORK_ORDERS_SUCCESS,
    props<ContributorJournalRecordSummaryResult>());

export const findRecordContributorJournalsErrorAction = createAction(
    FIND_RECORD_WORK_ORDERS_ERROR,
    props<ApplicationError>());

export const findAssignedContributorJournalsAction = createAction(
    FIND_ASSIGNED_WORK_ORDERS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributorJournalsSuccessAction = createAction(
    FIND_ASSIGNED_WORK_ORDERS_SUCCESS,
    props<ContributorJournalTaskSummaryResult>());

export const findAssignedContributorJournalsErrorAction = createAction(
    FIND_ASSIGNED_WORK_ORDERS_ERROR,
    props<ApplicationError>());

export const findPooledContributorJournalsAction = createAction(
    FIND_POOLED_WORK_ORDERS,
    props<{ filter: string, page: number }>());

export const findPooledContributorJournalsSuccessAction = createAction(
    FIND_POOLED_WORK_ORDERS_SUCCESS,
    props<ContributorJournalTaskSummaryResult>());

export const findPooledContributorJournalsErrorAction = createAction(
    FIND_POOLED_WORK_ORDERS_ERROR,
    props<ApplicationError>());

export const findArchivedContributorJournalsAction = createAction(
    FIND_ARCHIVED_WORK_ORDERS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedContributorJournalsSuccessAction = createAction(
    FIND_ARCHIVED_WORK_ORDERS_SUCCESS,
    props<ContributorJournalRecordSummaryResult>());

export const findArchivedContributorJournalsErrorAction = createAction(
    FIND_ARCHIVED_WORK_ORDERS_ERROR,
    props<ApplicationError>());

export const countAssignedContributorJournalAction = createAction(
    COUNT_ASSIGNED_WORK_ORDER);

export const countAssignedContributorJournalSuccessAction = createAction(
    COUNT_ASSIGNED_WORK_ORDER_SUCCESS,
    props<{ count: number }>());

export const countAssignedContributorJournalErrorAction = createAction(
    COUNT_ASSIGNED_WORK_ORDER_ERROR,
    props<ApplicationError>());

export const countPooledContributorJournalAction = createAction(
    COUNT_POOLED_WORK_ORDER);

export const countPooledContributorJournalSuccessAction = createAction(
    COUNT_POOLED_WORK_ORDER_SUCCESS,
    props<{ count: number }>());

export const countPooledContributorJournalErrorAction = createAction(
    COUNT_POOLED_WORK_ORDER_ERROR,
    props<ApplicationError>());

export const findPagedContributorJournalsAction = createAction(
    FIND_PAGED_WORK_ORDERS,
    props<{ filter: string, page: number }>());

export const findPagedContributorJournalsSuccessAction = createAction(
    FIND_PAGED_WORK_ORDERS_SUCCESS,
    props<ContributorJournalResult>());

export const findPagedContributorJournalsErrorAction = createAction(
    FIND_PAGED_WORK_ORDERS_ERROR,
    props<ApplicationError>());

export const findContributorJournalTaskByTaskIdAction = createAction(
    FIND_WORK_ORDER_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributorJournalTaskByTaskIdSuccessAction = createAction(
    FIND_WORK_ORDER_TASK_BY_TASK_ID_SUCCESS,
    props<ContributorJournalTaskSummary>());

export const findContributorJournalTaskByTaskIdErrorAction = createAction(
    FIND_WORK_ORDER_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributorJournalRecordByRecordIdAction = createAction(
    FIND_WORK_ORDER_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributorJournalRecordByRecordIdSuccessAction = createAction(
    FIND_WORK_ORDER_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributorJournalRecordSummary>());

export const findContributorJournalRecordByRecordIdErrorAction = createAction(
    FIND_WORK_ORDER_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributorJournalTaskAction = createAction(
    CLAIM_WORK_ORDER_TASK,
    props<{ taskIds: string[] }>());

export const claimContributorJournalTaskSuccessAction = createAction(
    CLAIM_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const releaseContributorJournalTaskAction = createAction(
    RELEASE_WORK_ORDER_TASK,
    props<{ taskId: string }>());

export const releaseContributorJournalTaskSuccessAction = createAction(
    RELEASE_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const completeContributorJournalTaskAction = createAction(
    COMPLETE_WORK_ORDER_TASK,
    props<{ taskId: string }>());

export const completeAndPrintContributorJournalTaskAction = createAction(
    COMPLETE_AND_PRINT_WORK_ORDER_TASK,
    props<{ taskId: string }>());

export const completeContributorJournalTaskSuccessAction = createAction(
    COMPLETE_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const completeContributorJournalTaskErrorAction = createAction(
    COMPLETE_WORK_ORDER_TASK_ERROR,
    props<ApplicationError>());

export const cancelContributorJournalTaskAction = createAction(
    CANCEL_WORK_ORDER_TASK,
    props<ContributorJournalTaskSummary>());

export const cancelContributorJournalTaskSuccessAction = createAction(
    CANCEL_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const cancelContributorJournalTaskErrorAction = createAction(
    CANCEL_WORK_ORDER_TASK_ERROR,
    props<ApplicationError>());

export const startContributorJournalTaskAction = createAction(
    START_WORK_ORDER_TASK,
    props<ContributorJournal>());

export const startContributorJournalTaskSuccessAction = createAction(
    START_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const startContributorJournalTaskErrorAction = createAction(
    START_WORK_ORDER_TASK_ERROR,
    props<ApplicationError>());

export const updateContributorJournalAction = createAction(
    UPDATE_WORK_ORDER,
    props<ContributorJournal>());

export const updateContributorJournalSuccessAction = createAction(
    UPDATE_WORK_ORDER_SUCCESS,
    props<ContributorJournal>());

export const updateContributorJournalErrorAction = createAction(
    UPDATE_WORK_ORDER_ERROR,
    props<ApplicationError>());

export const removeContributorJournalTaskAction = createAction(
    REMOVE_WORK_ORDER_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributorJournalTaskSuccessAction = createAction(
    REMOVE_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const removeContributorJournalTaskErrorAction = createAction(
    REMOVE_WORK_ORDER_TASK_ERROR,
    props<ApplicationError>());

export const queryContributorJournalTaskAction = createAction(
    QUERY_WORK_ORDER_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributorJournalTaskSuccessAction = createAction(
    QUERY_WORK_ORDER_TASK_SUCCESS,
    props<{ message: string }>());

export const queryContributorJournalTaskErrorAction = createAction(
    QUERY_WORK_ORDER_TASK_ERROR,
    props<ApplicationError>());

export const newContributorJournalTaskAction = createAction(
    NEW_WORK_ORDER_TASK);

export const reloadContributorJournalPageAction = createAction(
    RELOAD_WORK_ORDER_PAGE);

export const loadContributorJournalAction = createAction(
    LOAD_WORK_ORDER,
    props<ContributorJournal>());

export const resetContributorJournalAction = createAction(
    RESET_WORK_ORDER);


export const openContributorJournalAction = createAction(
    OPEN_WORK_ORDER,
    props<{ ContributorJournal: ContributorJournal, opener: ContributorJournalOpener }>());

export const openContributorJournalSuccessAction = createAction(
    OPEN_WORK_ORDER_SUCCESS,
    props<ApplicationSuccess>());

export const openContributorJournalErrorAction = createAction(
    OPEN_WORK_ORDER_ERROR,
    props<ApplicationError>());

export const closeContributorJournalAction = createAction(
    CLOSE_WORK_ORDER,
    props<{ ContributorJournal: ContributorJournal, closer: ContributorJournalCloser }>());

export const closeContributorJournalSuccessAction = createAction(
    CLOSE_WORK_ORDER_SUCCESS,
    props<ApplicationSuccess>());

export const closeContributorJournalErrorAction = createAction(
    CLOSE_WORK_ORDER_ERROR,
    props<ApplicationError>());


export const assignContributorJournalAction = createAction(
    ASSIGN_WORK_ORDER,
    props<{ ContributorJournal: ContributorJournal, assigner: ContributorJournalAssigner }>());

export const assignContributorJournalSuccessAction = createAction(
    ASSIGN_WORK_ORDER_SUCCESS,
    props<ApplicationSuccess>());

export const assignContributorJournalErrorAction = createAction(
    ASSIGN_WORK_ORDER_ERROR,
    props<ApplicationError>());

export const reassignContributorJournalAction = createAction(
    REASSIGN_WORK_ORDER,
    props<{ ContributorJournal: ContributorJournal, reassigner: ContributorJournalReassigner }>());

export const reassignContributorJournalSuccessAction = createAction(
    REASSIGN_WORK_ORDER_SUCCESS,
    props<ApplicationSuccess>());

export const reassignContributorJournalErrorAction = createAction(
    REASSIGN_WORK_ORDER_ERROR,
    props<ApplicationError>());

export const postContributorJournalThreadAction = createAction(
    POST_WORK_ORDER_THREAD ,
    props<{ ContributorJournal: ContributorJournal, poster: ContributorJournalThreadPoster }>());

export const postContributorJournalThreadSuccessAction = createAction(
    POST_WORK_ORDER_THREAD_SUCCESS,
    props<ApplicationSuccess>());

export const postContributorJournalThreadErrorAction = createAction(
    POST_WORK_ORDER_THREAD_ERROR,
    props<ApplicationError>());


// thread, material, plan, attachments

export const findContributorJournalThreadsAction = createAction(
    FIND_WORK_ORDER_THREADS,
    props<ContributorJournal>());

export const findContributorJournalThreadsSuccessAction = createAction(
    FIND_WORK_ORDER_THREADS_SUCCESS,
    props<{ threads: ContributorJournalThread[] }>());

export const findContributorJournalThreadsErrorAction = createAction(
    FIND_WORK_ORDER_THREADS_ERROR,
    props<ApplicationError>());

export const addContributorJournalThreadAction = createAction(
    ADD_WORK_ORDER_THREAD,
    props<{ ContributorJournal: ContributorJournal, thread: ContributorJournalThread }>());

export const addContributorJournalThreadSuccessAction = createAction(
    ADD_WORK_ORDER_THREAD_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalThreadErrorAction = createAction(
    ADD_WORK_ORDER_THREAD_ERROR,
    props<ApplicationError>());

export const updateContributorJournalThreadAction = createAction(
    UPDATE_WORK_ORDER_THREAD,
    props<{ ContributorJournal: ContributorJournal, thread: ContributorJournalThread }>());

export const updateContributorJournalThreadSuccessAction = createAction(
    UPDATE_WORK_ORDER_THREAD_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalThreadErrorAction = createAction(
    UPDATE_WORK_ORDER_THREAD_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalThreadAction = createAction(
    DELETE_WORK_ORDER_THREAD,
    props<{ ContributorJournal: ContributorJournal, thread: ContributorJournalThread }>());

export const deleteContributorJournalThreadSuccessAction = createAction(
    DELETE_WORK_ORDER_THREAD_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalThreadErrorAction = createAction(
    DELETE_WORK_ORDER_THREAD_ERROR,
    props<ApplicationError>());


export const findContributorJournalMaterialsAction = createAction(
    FIND_WORK_ORDER_MATERIALS,
    props<ContributorJournal>());

export const findContributorJournalMaterialsSuccessAction = createAction(
    FIND_WORK_ORDER_MATERIALS_SUCCESS,
    props<{ materials: ContributorJournalMaterial[] }>());

export const findContributorJournalMaterialsErrorAction = createAction(
    FIND_WORK_ORDER_MATERIALS_ERROR,
    props<ApplicationError>());

export const addContributorJournalMaterialAction = createAction(
    ADD_WORK_ORDER_MATERIAL,
    props<{ ContributorJournal: ContributorJournal, material: ContributorJournalMaterial }>());

export const addContributorJournalMaterialSuccessAction = createAction(
    ADD_WORK_ORDER_MATERIAL_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalMaterialErrorAction = createAction(
    ADD_WORK_ORDER_MATERIAL_ERROR,
    props<ApplicationError>());

export const updateContributorJournalMaterialAction = createAction(
    UPDATE_WORK_ORDER_MATERIAL,
    props<{ ContributorJournal: ContributorJournal, material: ContributorJournalMaterial }>());

export const updateContributorJournalMaterialSuccessAction = createAction(
    UPDATE_WORK_ORDER_MATERIAL_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalMaterialErrorAction = createAction(
    UPDATE_WORK_ORDER_MATERIAL_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalMaterialAction = createAction(
    DELETE_WORK_ORDER_MATERIAL,
    props<{ ContributorJournal: ContributorJournal, material: ContributorJournalMaterial }>());

export const deleteContributorJournalMaterialSuccessAction = createAction(
    DELETE_WORK_ORDER_MATERIAL_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalMaterialErrorAction = createAction(
    DELETE_WORK_ORDER_MATERIAL_ERROR,
    props<ApplicationError>());

export const findContributorJournalPlansAction = createAction(
    FIND_WORK_ORDER_PLANS,
    props<ContributorJournal>());

export const findContributorJournalPlansSuccessAction = createAction(
    FIND_WORK_ORDER_PLANS_SUCCESS,
    props<{ plans: ContributorJournalPlan[] }>());

export const findContributorJournalPlansErrorAction = createAction(
    FIND_WORK_ORDER_PLANS_ERROR,
    props<ApplicationError>());

export const addContributorJournalPlanAction = createAction(
    ADD_WORK_ORDER_PLAN,
    props<{ ContributorJournal: ContributorJournal, plan: ContributorJournalPlan }>());

export const addContributorJournalPlanSuccessAction = createAction(
    ADD_WORK_ORDER_PLAN_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalPlanErrorAction = createAction(
    ADD_WORK_ORDER_PLAN_ERROR,
    props<ApplicationError>());

export const updateContributorJournalPlanAction = createAction(
    UPDATE_WORK_ORDER_PLAN,
    props<{ ContributorJournal: ContributorJournal, plan: ContributorJournalPlan }>());

export const updateContributorJournalPlanSuccessAction = createAction(
    UPDATE_WORK_ORDER_PLAN_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalPlanErrorAction = createAction(
    UPDATE_WORK_ORDER_PLAN_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalPlanAction = createAction(
    DELETE_WORK_ORDER_PLAN,
    props<{ ContributorJournal: ContributorJournal, plan: ContributorJournalPlan }>());

export const deleteContributorJournalPlanSuccessAction = createAction(
    DELETE_WORK_ORDER_PLAN_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalPlanErrorAction = createAction(
    DELETE_WORK_ORDER_PLAN_ERROR,
    props<ApplicationError>());


export const findContributorJournalPhotosAction = createAction(
    FIND_WORK_ORDER_PHOTOS,
    props<ContributorJournal>());

export const findContributorJournalPhotosSuccessAction = createAction(
    FIND_WORK_ORDER_PHOTOS_SUCCESS,
    props<{ photos: ContributorJournalPhoto[] }>());

export const findContributorJournalPhotosErrorAction = createAction(
    FIND_WORK_ORDER_PHOTOS_ERROR,
    props<ApplicationError>());

export const addContributorJournalPhotoAction = createAction(
    ADD_WORK_ORDER_PHOTO,
    props<{ ContributorJournal: ContributorJournal, photo: ContributorJournalPhoto }>());

export const addContributorJournalPhotoSuccessAction = createAction(
    ADD_WORK_ORDER_PHOTO_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalPhotoErrorAction = createAction(
    ADD_WORK_ORDER_PHOTO_ERROR,
    props<ApplicationError>());

export const updateContributorJournalPhotoAction = createAction(
    UPDATE_WORK_ORDER_PHOTO,
    props<{ ContributorJournal: ContributorJournal, photo: ContributorJournalPhoto }>());

export const updateContributorJournalPhotoSuccessAction = createAction(
    UPDATE_WORK_ORDER_PHOTO_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalPhotoErrorAction = createAction(
    UPDATE_WORK_ORDER_PHOTO_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalPhotoAction = createAction(
    DELETE_WORK_ORDER_PHOTO,
    props<{ ContributorJournal: ContributorJournal, photo: ContributorJournalPhoto }>());

export const deleteContributorJournalPhotoSuccessAction = createAction(
    DELETE_WORK_ORDER_PHOTO_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalPhotoErrorAction = createAction(
    DELETE_WORK_ORDER_PHOTO_ERROR,
    props<ApplicationError>());

export const findContributorJournalDocumentsAction = createAction(
    FIND_WORK_ORDER_DOCUMENTS,
    props<ContributorJournal>());

export const findContributorJournalDocumentsSuccessAction = createAction(
    FIND_WORK_ORDER_DOCUMENTS_SUCCESS,
    props<{ documents: ContributorJournalDocument[] }>());

export const findContributorJournalDocumentsErrorAction = createAction(
    FIND_WORK_ORDER_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const addContributorJournalDocumentAction = createAction(
    ADD_WORK_ORDER_DOCUMENT,
    props<{ ContributorJournal: ContributorJournal, document: ContributorJournalDocument }>());

export const addContributorJournalDocumentSuccessAction = createAction(
    ADD_WORK_ORDER_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalDocumentErrorAction = createAction(
    ADD_WORK_ORDER_DOCUMENT_ERROR,
    props<ApplicationError>());

export const updateContributorJournalDocumentAction = createAction(
    UPDATE_WORK_ORDER_DOCUMENT,
    props<{ ContributorJournal: ContributorJournal, document: ContributorJournalDocument }>());

export const updateContributorJournalDocumentSuccessAction = createAction(
    UPDATE_WORK_ORDER_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalDocumentErrorAction = createAction(
    UPDATE_WORK_ORDER_DOCUMENT_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalDocumentAction = createAction(
    DELETE_WORK_ORDER_DOCUMENT,
    props<{ ContributorJournal: ContributorJournal, document: ContributorJournalDocument }>());

export const deleteContributorJournalDocumentSuccessAction = createAction(
    DELETE_WORK_ORDER_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalDocumentErrorAction = createAction(
    DELETE_WORK_ORDER_DOCUMENT_ERROR,
    props<ApplicationError>());
