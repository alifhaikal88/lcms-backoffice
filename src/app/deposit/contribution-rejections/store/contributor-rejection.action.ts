import {createAction, props} from '@ngrx/store';
import {
    ContributionRejection,
    ContributionRejectionRecordSummary,
    ContributionRejectionRecordSummaryResult,
    ContributionRejectionResult,
    ContributionRejectionTaskSummary,
    ContributionRejectionTaskSummaryResult
} from '@app/shared/models/contribution-rejection.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributionRejectionTaskStarter} from "@app/shared/models/contribution-rejection-task-starter.model";
import {ContributionRejectionTransaction} from "@app/shared/models/contribution-rejection-transaction.model";

export const FIND_ASSIGNED_CONTRIBUTION_REJECTIONS = '[ContributionRejection] Find Assigned ContributionRejections';
export const FIND_ASSIGNED_CONTRIBUTION_REJECTIONS_SUCCESS = '[ContributionRejection] Find Assigned ContributionRejections Success';
export const FIND_ASSIGNED_CONTRIBUTION_REJECTIONS_ERROR = '[ContributionRejection] Find Assigned ContributionRejections Error';
export const FIND_POOLED_CONTRIBUTION_REJECTIONS = '[ContributionRejection] Find Pooled ContributionRejections';
export const FIND_POOLED_CONTRIBUTION_REJECTIONS_SUCCESS = '[ContributionRejection] Find Pooled ContributionRejections Success';
export const FIND_POOLED_CONTRIBUTION_REJECTIONS_ERROR = '[ContributionRejection] Find Pooled ContributionRejections Error';

export const FIND_RECORD_CONTRIBUTION_REJECTIONS = '[ContributionRejection] Find Archived ContributionRejections';
export const FIND_RECORD_CONTRIBUTION_REJECTIONS_SUCCESS = '[ContributionRejection] Find Archived ContributionRejections Success';
export const FIND_RECORD_CONTRIBUTION_REJECTIONS_ERROR = '[ContributionRejection] Find Archived ContributionRejections Error';

export const FIND_ARCHIVED_CONTRIBUTION_REJECTIONS = '[ContributionRejection] Find Archived ContributionRejections';
export const FIND_ARCHIVED_CONTRIBUTION_REJECTIONS_SUCCESS = '[ContributionRejection] Find Archived ContributionRejections Success';
export const FIND_ARCHIVED_CONTRIBUTION_REJECTIONS_ERROR = '[ContributionRejection] Find Archived ContributionRejections Error';

export const COUNT_ASSIGNED_CONTRIBUTION_REJECTION = '[ContributionRejection] Count Assigned ContributionRejections';
export const COUNT_ASSIGNED_CONTRIBUTION_REJECTION_SUCCESS = '[ContributionRejection] Count Assigned ContributionRejections Success';
export const COUNT_ASSIGNED_CONTRIBUTION_REJECTION_ERROR = '[ContributionRejection] Count Assigned ContributionRejections Error';
export const COUNT_POOLED_CONTRIBUTION_REJECTION = '[ContributionRejection] Count Pooled ContributionRejections';
export const COUNT_POOLED_CONTRIBUTION_REJECTION_SUCCESS = '[ContributionRejection] Count Pooled ContributionRejections Success';
export const COUNT_POOLED_CONTRIBUTION_REJECTION_ERROR = '[ContributionRejection] Count Pooled ContributionRejections Error';

export const FIND_CONTRIBUTION_REJECTION_TASK_BY_TASK_ID = '[ContributionRejection] Find ContributionRejection Task By Task Id';
export const FIND_CONTRIBUTION_REJECTION_TASK_BY_TASK_ID_SUCCESS = '[ContributionRejection] Find ContributionRejection Task By Task Id Success';
export const FIND_CONTRIBUTION_REJECTION_TASK_BY_TASK_ID_ERROR = '[ContributionRejection] Find ContributionRejection Task By Task Id Error';
export const FIND_CONTRIBUTION_REJECTION_RECORD_BY_RECORD_ID = '[ContributionRejection] Find ContributionRejection Record By Record Id';
export const FIND_CONTRIBUTION_REJECTION_RECORD_BY_RECORD_ID_SUCCESS = '[ContributionRejection] Find ContributionRejection Record By Record Id Success';
export const FIND_CONTRIBUTION_REJECTION_RECORD_BY_RECORD_ID_ERROR = '[ContributionRejection] Find ContributionRejection Record By Record Id Error';
export const START_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Start ContributionRejection Task';
export const START_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Start ContributionRejection Task Success';
export const START_CONTRIBUTION_REJECTION_TASK_ERROR = '[ContributionRejection] Start ContributionRejection Task Error';
export const CLAIM_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Claim ContributionRejection Task';
export const CLAIM_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Claim ContributionRejection Task Success';
export const RELEASE_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Release ContributionRejection Task';
export const RELEASE_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Release ContributionRejection Task Success';
export const COMPLETE_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Complete ContributionRejection Task';
export const COMPLETE_AND_PRINT_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Complete And Print ContributionRejection Task';
export const COMPLETE_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Complete ContributionRejection Task Success';
export const COMPLETE_CONTRIBUTION_REJECTION_TASK_ERROR = '[ContributionRejection] Complete ContributionRejection Task Error';
export const CANCEL_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Cancel ContributionRejection Task';
export const CANCEL_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Cancel ContributionRejection Task Success';
export const CANCEL_CONTRIBUTION_REJECTION_TASK_ERROR = '[ContributionRejection] Cancel ContributionRejection Task Error';
export const REMOVE_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Remove ContributionRejection Task';
export const REMOVE_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Remove ContributionRejection Task Success';
export const REMOVE_CONTRIBUTION_REJECTION_TASK_ERROR = '[ContributionRejection] Remove ContributionRejection Task Error';

export const FIND_PAGED_CONTRIBUTION_REJECTIONS = '[ContributionRejection] Find Paged ContributionRejections';
export const FIND_PAGED_CONTRIBUTION_REJECTIONS_SUCCESS = '[ContributionRejection] Find Paged ContributionRejections Success';
export const FIND_PAGED_CONTRIBUTION_REJECTIONS_ERROR = '[ContributionRejection] Find Paged ContributionRejections Error';
export const FIND_CONTRIBUTION_REJECTION_BY_REFERENCE_NO = '[ContributionRejection] Find Assigned ContributionRejection By Reference No';
export const FIND_CONTRIBUTION_REJECTION_BY_REFERENCE_NO_SUCCESS = '[ContributionRejection] Find Assigned ContributionRejection By Reference No Success';
export const FIND_CONTRIBUTION_REJECTION_BY_REFERENCE_NO_ERROR = '[ContributionRejection] Find Assigned ContributionRejection By Reference No Error';
export const UPDATE_CONTRIBUTION_REJECTION = '[ContributionRejection] Update ContributionRejection';
export const UPDATE_CONTRIBUTION_REJECTION_SUCCESS = '[ContributionRejection] Update ContributionRejection Success';
export const UPDATE_CONTRIBUTION_REJECTION_ERROR = '[ContributionRejection] Update ContributionRejection Error';

export const QUERY_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] Query ContributionRejection task';
export const QUERY_CONTRIBUTION_REJECTION_TASK_SUCCESS = '[ContributionRejection] Query ContributionRejection task success';
export const QUERY_CONTRIBUTION_REJECTION_TASK_ERROR = '[ContributionRejection] Query ContributionRejection task error';
export const NEW_CONTRIBUTION_REJECTION_TASK = '[ContributionRejection] New ContributionRejection';
export const RELOAD_CONTRIBUTION_REJECTION_PAGE = '[ContributionRejection] Reload ContributionRejection page';
export const LOAD_CONTRIBUTION_REJECTION = '[ContributionRejection] Load ContributionRejection';
export const RESET_CONTRIBUTION_REJECTION = '[ContributionRejection] Reset ContributionRejection';

// entry
export const FIND_CONTRIBUTION_REJECTION_ENTRIES = '[ContributionRejection] Find ContributionRejection Entry';
export const FIND_CONTRIBUTION_REJECTION_ENTRIES_SUCCESS = '[ContributionRejection] Find ContributionRejection Entry  Success';
export const FIND_CONTRIBUTION_REJECTION_ENTRIES_ERROR = '[ContributionRejection] Find ContributionRejection Entry  Error';
export const ADD_CONTRIBUTION_REJECTION_ENTRY = '[ContributionRejection] Add ContributionRejection Entry';
export const ADD_CONTRIBUTION_REJECTION_ENTRY_SUCCESS = '[ContributionRejection] Add ContributionRejection Entry  Success';
export const ADD_CONTRIBUTION_REJECTION_ENTRY_ERROR = '[ContributionRejection] Add ContributionRejection Entry  Error';
export const UPDATE_CONTRIBUTION_REJECTION_ENTRY = '[ContributionRejection] Update ContributionRejection Entry';
export const UPDATE_CONTRIBUTION_REJECTION_ENTRY_SUCCESS = '[ContributionRejection] Update ContributionRejection Entry  Success';
export const UPDATE_CONTRIBUTION_REJECTION_ENTRY_ERROR = '[ContributionRejection] Update ContributionRejection Entry  Error';
export const DELETE_CONTRIBUTION_REJECTION_ENTRY = '[ContributionRejection] Delete ContributionRejection Entry';
export const DELETE_CONTRIBUTION_REJECTION_ENTRY_SUCCESS = '[ContributionRejection] Delete ContributionRejection Entry  Success';
export const DELETE_CONTRIBUTION_REJECTION_ENTRY_ERROR = '[ContributionRejection] Delete ContributionRejection Entry  Error';
// entry
export const FIND_CONTRIBUTION_REJECTION_TRANSACTIONS = '[ContributionRejection] Find ContributionRejection Transaction';
export const FIND_CONTRIBUTION_REJECTION_TRANSACTIONS_SUCCESS = '[ContributionRejection] Find ContributionRejection Transaction  Success';
export const FIND_CONTRIBUTION_REJECTION_TRANSACTIONS_ERROR = '[ContributionRejection] Find ContributionRejection Transaction  Error';
export const ADD_CONTRIBUTION_REJECTION_TRANSACTION = '[ContributionRejection] Add ContributionRejection Transaction';
export const ADD_CONTRIBUTION_REJECTION_TRANSACTION_SUCCESS = '[ContributionRejection] Add ContributionRejection Transaction  Success';
export const ADD_CONTRIBUTION_REJECTION_TRANSACTION_ERROR = '[ContributionRejection] Add ContributionRejection Transaction  Error';
export const UPDATE_CONTRIBUTION_REJECTION_TRANSACTION = '[ContributionRejection] Update ContributionRejection Transaction';
export const UPDATE_CONTRIBUTION_REJECTION_TRANSACTION_SUCCESS = '[ContributionRejection] Update ContributionRejection Transaction  Success';
export const UPDATE_CONTRIBUTION_REJECTION_TRANSACTION_ERROR = '[ContributionRejection] Update ContributionRejection Transaction  Error';
export const DELETE_CONTRIBUTION_REJECTION_TRANSACTION = '[ContributionRejection] Delete ContributionRejection Transaction';
export const DELETE_CONTRIBUTION_REJECTION_TRANSACTION_SUCCESS = '[ContributionRejection] Delete ContributionRejection Transaction  Success';
export const DELETE_CONTRIBUTION_REJECTION_TRANSACTION_ERROR = '[ContributionRejection] Delete ContributionRejection Transaction  Error';

export const findContributionRejectionByReferenceNoAction = createAction(
    FIND_CONTRIBUTION_REJECTION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributionRejectionByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTION_REJECTION_BY_REFERENCE_NO_SUCCESS,
    props<ContributionRejection>());

export const findContributionRejectionByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTION_REJECTION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordContributionRejectionsAction = createAction(
    FIND_RECORD_CONTRIBUTION_REJECTIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordContributionRejectionsSuccessAction = createAction(
    FIND_RECORD_CONTRIBUTION_REJECTIONS_SUCCESS,
    props<ContributionRejectionRecordSummaryResult>());

export const findRecordContributionRejectionsErrorAction = createAction(
    FIND_RECORD_CONTRIBUTION_REJECTIONS_ERROR,
    props<ApplicationError>());

export const findAssignedContributionRejectionsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_REJECTIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributionRejectionsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_REJECTIONS_SUCCESS,
    props<ContributionRejectionTaskSummaryResult>());

export const findAssignedContributionRejectionsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_REJECTIONS_ERROR,
    props<ApplicationError>());

export const findPooledContributionRejectionsAction = createAction(
    FIND_POOLED_CONTRIBUTION_REJECTIONS,
    props<{ filter: string, page: number }>());

export const findPooledContributionRejectionsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTION_REJECTIONS_SUCCESS,
    props<ContributionRejectionTaskSummaryResult>());

export const findPooledContributionRejectionsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTION_REJECTIONS_ERROR,
    props<ApplicationError>());

export const findArchivedContributionRejectionsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_REJECTIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedContributionRejectionsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_REJECTIONS_SUCCESS,
    props<ContributionRejectionRecordSummaryResult>());

export const findArchivedContributionRejectionsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_REJECTIONS_ERROR,
    props<ApplicationError>());

export const countAssignedContributionRejectionAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_REJECTION);

export const countAssignedContributionRejectionSuccessAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_REJECTION_SUCCESS,
    props<{ count: number }>());

export const countAssignedContributionRejectionErrorAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_REJECTION_ERROR,
    props<ApplicationError>());

export const countPooledContributionRejectionAction = createAction(
    COUNT_POOLED_CONTRIBUTION_REJECTION);

export const countPooledContributionRejectionSuccessAction = createAction(
    COUNT_POOLED_CONTRIBUTION_REJECTION_SUCCESS,
    props<{ count: number }>());

export const countPooledContributionRejectionErrorAction = createAction(
    COUNT_POOLED_CONTRIBUTION_REJECTION_ERROR,
    props<ApplicationError>());

export const findPagedContributionRejectionsAction = createAction(
    FIND_PAGED_CONTRIBUTION_REJECTIONS,
    props<{ filter: string, page: number }>());

export const findPagedContributionRejectionsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_REJECTIONS_SUCCESS,
    props<ContributionRejectionResult>());

export const findPagedContributionRejectionsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_REJECTIONS_ERROR,
    props<ApplicationError>());

export const findContributionRejectionTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTION_REJECTION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributionRejectionTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTION_REJECTION_TASK_BY_TASK_ID_SUCCESS,
    props<ContributionRejectionTaskSummary>());

export const findContributionRejectionTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTION_REJECTION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributionRejectionRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTION_REJECTION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributionRejectionRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTION_REJECTION_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributionRejectionRecordSummary>());

export const findContributionRejectionRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTION_REJECTION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributionRejectionTaskAction = createAction(
    CLAIM_CONTRIBUTION_REJECTION_TASK,
    props<{ taskIds: string[] }>());

export const claimContributionRejectionTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseContributionRejectionTaskAction = createAction(
    RELEASE_CONTRIBUTION_REJECTION_TASK,
    props<{ taskId: string }>());

export const releaseContributionRejectionTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributionRejectionTaskAction = createAction(
    COMPLETE_CONTRIBUTION_REJECTION_TASK,
    props<{ taskId: string }>());

export const completeContributionRejectionTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionRejectionTaskAction = createAction(
    CANCEL_CONTRIBUTION_REJECTION_TASK,
    props<ContributionRejectionTaskSummary>());

export const cancelContributionRejectionTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionRejectionTaskErrorAction = createAction(
    CANCEL_CONTRIBUTION_REJECTION_TASK_ERROR,
    props<ApplicationError>());

export const startContributionRejectionTaskAction = createAction(
    START_CONTRIBUTION_REJECTION_TASK,
    props<ContributionRejectionTaskStarter>());

export const startContributionRejectionTaskSuccessAction = createAction(
    START_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributionRejectionTaskErrorAction = createAction(
    START_CONTRIBUTION_REJECTION_TASK_ERROR,
    props<ApplicationError>());

export const updateContributionRejectionAction = createAction(
    UPDATE_CONTRIBUTION_REJECTION,
    props<ContributionRejection>());

export const updateContributionRejectionSuccessAction = createAction(
    UPDATE_CONTRIBUTION_REJECTION_SUCCESS,
    props<ContributionRejection>());

export const updateContributionRejectionErrorAction = createAction(
    UPDATE_CONTRIBUTION_REJECTION_ERROR,
    props<ApplicationError>());

export const removeContributionRejectionTaskAction = createAction(
    REMOVE_CONTRIBUTION_REJECTION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributionRejectionTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributionRejectionTaskErrorAction = createAction(
    REMOVE_CONTRIBUTION_REJECTION_TASK_ERROR,
    props<ApplicationError>());

export const queryContributionRejectionTaskAction = createAction(
    QUERY_CONTRIBUTION_REJECTION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributionRejectionTaskSuccessAction = createAction(
    QUERY_CONTRIBUTION_REJECTION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributionRejectionTaskErrorAction = createAction(
    QUERY_CONTRIBUTION_REJECTION_TASK_ERROR,
    props<ApplicationError>());

export const newContributionRejectionTaskAction = createAction(
    NEW_CONTRIBUTION_REJECTION_TASK);

export const reloadContributionRejectionPageAction = createAction(
    RELOAD_CONTRIBUTION_REJECTION_PAGE);

export const loadContributionRejectionAction = createAction(
    LOAD_CONTRIBUTION_REJECTION,
    props<ContributionRejection>());

export const resetContributionRejectionAction = createAction(
    RESET_CONTRIBUTION_REJECTION);

//  related

// transaction
export const findContributionRejectionTransactionsAction = createAction(
    FIND_CONTRIBUTION_REJECTION_TRANSACTIONS,
    props<ContributionRejection>());

export const findContributionRejectionTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTION_REJECTION_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributionRejectionTransaction[] }>());

export const findContributionRejectionTransactionsErrorAction = createAction(
    FIND_CONTRIBUTION_REJECTION_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addContributionRejectionTransactionAction = createAction(
    ADD_CONTRIBUTION_REJECTION_TRANSACTION,
    props<{ rejection: ContributionRejection, transaction: ContributionRejectionTransaction }>());

export const addContributionRejectionTransactionSuccessAction = createAction(
    ADD_CONTRIBUTION_REJECTION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addContributionRejectionTransactionErrorAction = createAction(
    ADD_CONTRIBUTION_REJECTION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateContributionRejectionTransactionAction = createAction(
    UPDATE_CONTRIBUTION_REJECTION_TRANSACTION,
    props<{ rejection: ContributionRejection, transaction: ContributionRejectionTransaction }>());

export const updateContributionRejectionTransactionSuccessAction = createAction(
    UPDATE_CONTRIBUTION_REJECTION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributionRejectionTransactionErrorAction = createAction(
    UPDATE_CONTRIBUTION_REJECTION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteContributionRejectionTransactionAction = createAction(
    DELETE_CONTRIBUTION_REJECTION_TRANSACTION,
    props<{ rejection: ContributionRejection, transaction: ContributionRejectionTransaction }>());

export const deleteContributionRejectionTransactionSuccessAction = createAction(
    DELETE_CONTRIBUTION_REJECTION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributionRejectionTransactionErrorAction = createAction(
    DELETE_CONTRIBUTION_REJECTION_TRANSACTION_ERROR,
    props<ApplicationError>());

