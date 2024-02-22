import {createAction, props} from '@ngrx/store';
import {
    MonthlyClosing,
    MonthlyClosingRecordSummary,
    MonthlyClosingRecordSummaryResult,
    MonthlyClosingResult,
    MonthlyClosingTaskSummary,
    MonthlyClosingTaskSummaryResult
} from '@app/shared/models/monthly-closing.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {MonthlyClosingTaskStarter} from "@app/shared/models/monthly-closing-task-starter.model";

export const FIND_ASSIGNED_MONTHLY_CLOSINGS = '[MonthlyClosing] Find Assigned MonthlyClosings';
export const FIND_ASSIGNED_MONTHLY_CLOSINGS_SUCCESS = '[MonthlyClosing] Find Assigned MonthlyClosings Success';
export const FIND_ASSIGNED_MONTHLY_CLOSINGS_ERROR = '[MonthlyClosing] Find Assigned MonthlyClosings Error';
export const FIND_POOLED_MONTHLY_CLOSINGS = '[MonthlyClosing] Find Pooled MonthlyClosings';
export const FIND_POOLED_MONTHLY_CLOSINGS_SUCCESS = '[MonthlyClosing] Find Pooled MonthlyClosings Success';
export const FIND_POOLED_MONTHLY_CLOSINGS_ERROR = '[MonthlyClosing] Find Pooled MonthlyClosings Error';

export const FIND_RECORD_MONTHLY_CLOSINGS = '[MonthlyClosing] Find Archived MonthlyClosings';
export const FIND_RECORD_MONTHLY_CLOSINGS_SUCCESS = '[MonthlyClosing] Find Archived MonthlyClosings Success';
export const FIND_RECORD_MONTHLY_CLOSINGS_ERROR = '[MonthlyClosing] Find Archived MonthlyClosings Error';

export const FIND_ARCHIVED_MONTHLY_CLOSINGS = '[MonthlyClosing] Find Archived MonthlyClosings';
export const FIND_ARCHIVED_MONTHLY_CLOSINGS_SUCCESS = '[MonthlyClosing] Find Archived MonthlyClosings Success';
export const FIND_ARCHIVED_MONTHLY_CLOSINGS_ERROR = '[MonthlyClosing] Find Archived MonthlyClosings Error';

export const COUNT_ASSIGNED_MONTHLY_CLOSING = '[MonthlyClosing] Count Assigned MonthlyClosings';
export const COUNT_ASSIGNED_MONTHLY_CLOSING_SUCCESS = '[MonthlyClosing] Count Assigned MonthlyClosings Success';
export const COUNT_ASSIGNED_MONTHLY_CLOSING_ERROR = '[MonthlyClosing] Count Assigned MonthlyClosings Error';
export const COUNT_POOLED_MONTHLY_CLOSING = '[MonthlyClosing] Count Pooled MonthlyClosings';
export const COUNT_POOLED_MONTHLY_CLOSING_SUCCESS = '[MonthlyClosing] Count Pooled MonthlyClosings Success';
export const COUNT_POOLED_MONTHLY_CLOSING_ERROR = '[MonthlyClosing] Count Pooled MonthlyClosings Error';

export const FIND_MONTHLY_CLOSING_TASK_BY_TASK_ID = '[MonthlyClosing] Find MonthlyClosing Task By Task Id';
export const FIND_MONTHLY_CLOSING_TASK_BY_TASK_ID_SUCCESS = '[MonthlyClosing] Find MonthlyClosing Task By Task Id Success';
export const FIND_MONTHLY_CLOSING_TASK_BY_TASK_ID_ERROR = '[MonthlyClosing] Find MonthlyClosing Task By Task Id Error';
export const FIND_MONTHLY_CLOSING_RECORD_BY_RECORD_ID = '[MonthlyClosing] Find MonthlyClosing Record By Record Id';
export const FIND_MONTHLY_CLOSING_RECORD_BY_RECORD_ID_SUCCESS = '[MonthlyClosing] Find MonthlyClosing Record By Record Id Success';
export const FIND_MONTHLY_CLOSING_RECORD_BY_RECORD_ID_ERROR = '[MonthlyClosing] Find MonthlyClosing Record By Record Id Error';
export const START_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Start MonthlyClosing Task';
export const START_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Start MonthlyClosing Task Success';
export const START_MONTHLY_CLOSING_TASK_ERROR = '[MonthlyClosing] Start MonthlyClosing Task Error';
export const CLAIM_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Claim MonthlyClosing Task';
export const CLAIM_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Claim MonthlyClosing Task Success';
export const RELEASE_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Release MonthlyClosing Task';
export const RELEASE_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Release MonthlyClosing Task Success';
export const COMPLETE_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Complete MonthlyClosing Task';
export const COMPLETE_AND_PRINT_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Complete And Print MonthlyClosing Task';
export const COMPLETE_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Complete MonthlyClosing Task Success';
export const COMPLETE_MONTHLY_CLOSING_TASK_ERROR = '[MonthlyClosing] Complete MonthlyClosing Task Error';
export const CANCEL_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Cancel MonthlyClosing Task';
export const CANCEL_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Cancel MonthlyClosing Task Success';
export const CANCEL_MONTHLY_CLOSING_TASK_ERROR = '[MonthlyClosing] Cancel MonthlyClosing Task Error';
export const REMOVE_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Remove MonthlyClosing Task';
export const REMOVE_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Remove MonthlyClosing Task Success';
export const REMOVE_MONTHLY_CLOSING_TASK_ERROR = '[MonthlyClosing] Remove MonthlyClosing Task Error';

export const FIND_PAGED_MONTHLY_CLOSINGS = '[MonthlyClosing] Find Paged MonthlyClosings';
export const FIND_PAGED_MONTHLY_CLOSINGS_SUCCESS = '[MonthlyClosing] Find Paged MonthlyClosings Success';
export const FIND_PAGED_MONTHLY_CLOSINGS_ERROR = '[MonthlyClosing] Find Paged MonthlyClosings Error';
export const FIND_MONTHLY_CLOSING_BY_REFERENCE_NO = '[MonthlyClosing] Find Assigned MonthlyClosing By Reference No';
export const FIND_MONTHLY_CLOSING_BY_REFERENCE_NO_SUCCESS = '[MonthlyClosing] Find Assigned MonthlyClosing By Reference No Success';
export const FIND_MONTHLY_CLOSING_BY_REFERENCE_NO_ERROR = '[MonthlyClosing] Find Assigned MonthlyClosing By Reference No Error';
export const UPDATE_MONTHLY_CLOSING = '[MonthlyClosing] Update MonthlyClosing';
export const UPDATE_MONTHLY_CLOSING_SUCCESS = '[MonthlyClosing] Update MonthlyClosing Success';
export const UPDATE_MONTHLY_CLOSING_ERROR = '[MonthlyClosing] Update MonthlyClosing Error';

export const QUERY_MONTHLY_CLOSING_TASK = '[MonthlyClosing] Query MonthlyClosing task';
export const QUERY_MONTHLY_CLOSING_TASK_SUCCESS = '[MonthlyClosing] Query MonthlyClosing task success';
export const QUERY_MONTHLY_CLOSING_TASK_ERROR = '[MonthlyClosing] Query MonthlyClosing task error';
export const NEW_MONTHLY_CLOSING_TASK = '[MonthlyClosing] New MonthlyClosing';
export const RELOAD_MONTHLY_CLOSING_PAGE = '[MonthlyClosing] Reload MonthlyClosing page';
export const LOAD_MONTHLY_CLOSING = '[MonthlyClosing] Load MonthlyClosing';
export const RESET_MONTHLY_CLOSING = '[MonthlyClosing] Reset MonthlyClosing';

// transaction
export const FIND_MONTHLY_CLOSING_TRANSACTIONS = '[MonthlyClosing] Find MonthlyClosing Transaction';
export const FIND_MONTHLY_CLOSING_TRANSACTIONS_SUCCESS = '[MonthlyClosing] Find MonthlyClosing Transaction  Success';
export const FIND_MONTHLY_CLOSING_TRANSACTIONS_ERROR = '[MonthlyClosing] Find MonthlyClosing Transaction  Error';
export const ADD_MONTHLY_CLOSING_TRANSACTION = '[MonthlyClosing] Add MonthlyClosing Transaction';
export const ADD_MONTHLY_CLOSING_TRANSACTION_SUCCESS = '[MonthlyClosing] Add MonthlyClosing Transaction  Success';
export const ADD_MONTHLY_CLOSING_TRANSACTION_ERROR = '[MonthlyClosing] Add MonthlyClosing Transaction  Error';
export const UPDATE_MONTHLY_CLOSING_TRANSACTION = '[MonthlyClosing] Update MonthlyClosing Transaction';
export const UPDATE_MONTHLY_CLOSING_TRANSACTION_SUCCESS = '[MonthlyClosing] Update MonthlyClosing Transaction  Success';
export const UPDATE_MONTHLY_CLOSING_TRANSACTION_ERROR = '[MonthlyClosing] Update MonthlyClosing Transaction  Error';
export const DELETE_MONTHLY_CLOSING_TRANSACTION = '[MonthlyClosing] Delete MonthlyClosing Transaction';
export const DELETE_MONTHLY_CLOSING_TRANSACTION_SUCCESS = '[MonthlyClosing] Delete MonthlyClosing Transaction  Success';
export const DELETE_MONTHLY_CLOSING_TRANSACTION_ERROR = '[MonthlyClosing] Delete MonthlyClosing Transaction  Error';

export const findMonthlyClosingByReferenceNoAction = createAction(
    FIND_MONTHLY_CLOSING_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findMonthlyClosingByReferenceNoSuccessAction = createAction(
    FIND_MONTHLY_CLOSING_BY_REFERENCE_NO_SUCCESS,
    props<MonthlyClosing>());

export const findMonthlyClosingByReferenceNoErrorAction = createAction(
    FIND_MONTHLY_CLOSING_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordMonthlyClosingsAction = createAction(
    FIND_RECORD_MONTHLY_CLOSINGS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordMonthlyClosingsSuccessAction = createAction(
    FIND_RECORD_MONTHLY_CLOSINGS_SUCCESS,
    props<MonthlyClosingRecordSummaryResult>());

export const findRecordMonthlyClosingsErrorAction = createAction(
    FIND_RECORD_MONTHLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findAssignedMonthlyClosingsAction = createAction(
    FIND_ASSIGNED_MONTHLY_CLOSINGS,
    props<{ filter?: string, page?: number }>());

export const findAssignedMonthlyClosingsSuccessAction = createAction(
    FIND_ASSIGNED_MONTHLY_CLOSINGS_SUCCESS,
    props<MonthlyClosingTaskSummaryResult>());

export const findAssignedMonthlyClosingsErrorAction = createAction(
    FIND_ASSIGNED_MONTHLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findPooledMonthlyClosingsAction = createAction(
    FIND_POOLED_MONTHLY_CLOSINGS,
    props<{ filter: string, page: number }>());

export const findPooledMonthlyClosingsSuccessAction = createAction(
    FIND_POOLED_MONTHLY_CLOSINGS_SUCCESS,
    props<MonthlyClosingTaskSummaryResult>());

export const findPooledMonthlyClosingsErrorAction = createAction(
    FIND_POOLED_MONTHLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findArchivedMonthlyClosingsAction = createAction(
    FIND_ARCHIVED_MONTHLY_CLOSINGS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedMonthlyClosingsSuccessAction = createAction(
    FIND_ARCHIVED_MONTHLY_CLOSINGS_SUCCESS,
    props<MonthlyClosingRecordSummaryResult>());

export const findArchivedMonthlyClosingsErrorAction = createAction(
    FIND_ARCHIVED_MONTHLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const countAssignedMonthlyClosingAction = createAction(
    COUNT_ASSIGNED_MONTHLY_CLOSING);

export const countAssignedMonthlyClosingSuccessAction = createAction(
    COUNT_ASSIGNED_MONTHLY_CLOSING_SUCCESS,
    props<{ count: number }>());

export const countAssignedMonthlyClosingErrorAction = createAction(
    COUNT_ASSIGNED_MONTHLY_CLOSING_ERROR,
    props<ApplicationError>());

export const countPooledMonthlyClosingAction = createAction(
    COUNT_POOLED_MONTHLY_CLOSING);

export const countPooledMonthlyClosingSuccessAction = createAction(
    COUNT_POOLED_MONTHLY_CLOSING_SUCCESS,
    props<{ count: number }>());

export const countPooledMonthlyClosingErrorAction = createAction(
    COUNT_POOLED_MONTHLY_CLOSING_ERROR,
    props<ApplicationError>());

export const findPagedMonthlyClosingsAction = createAction(
    FIND_PAGED_MONTHLY_CLOSINGS,
    props<{ filter: string, page: number }>());

export const findPagedMonthlyClosingsSuccessAction = createAction(
    FIND_PAGED_MONTHLY_CLOSINGS_SUCCESS,
    props<MonthlyClosingResult>());

export const findPagedMonthlyClosingsErrorAction = createAction(
    FIND_PAGED_MONTHLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findMonthlyClosingTaskByTaskIdAction = createAction(
    FIND_MONTHLY_CLOSING_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findMonthlyClosingTaskByTaskIdSuccessAction = createAction(
    FIND_MONTHLY_CLOSING_TASK_BY_TASK_ID_SUCCESS,
    props<MonthlyClosingTaskSummary>());

export const findMonthlyClosingTaskByTaskIdErrorAction = createAction(
    FIND_MONTHLY_CLOSING_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findMonthlyClosingRecordByRecordIdAction = createAction(
    FIND_MONTHLY_CLOSING_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findMonthlyClosingRecordByRecordIdSuccessAction = createAction(
    FIND_MONTHLY_CLOSING_RECORD_BY_RECORD_ID_SUCCESS,
    props<MonthlyClosingRecordSummary>());

export const findMonthlyClosingRecordByRecordIdErrorAction = createAction(
    FIND_MONTHLY_CLOSING_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimMonthlyClosingTaskAction = createAction(
    CLAIM_MONTHLY_CLOSING_TASK,
    props<{ taskIds: string[] }>());

export const claimMonthlyClosingTaskSuccessAction = createAction(
    CLAIM_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseMonthlyClosingTaskAction = createAction(
    RELEASE_MONTHLY_CLOSING_TASK,
    props<{ taskId: string }>());

export const releaseMonthlyClosingTaskSuccessAction = createAction(
    RELEASE_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeMonthlyClosingTaskAction = createAction(
    COMPLETE_MONTHLY_CLOSING_TASK,
    props<{ taskId: string }>());

export const completeMonthlyClosingTaskSuccessAction = createAction(
    COMPLETE_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelMonthlyClosingTaskAction = createAction(
    CANCEL_MONTHLY_CLOSING_TASK,
    props<MonthlyClosingTaskSummary>());

export const cancelMonthlyClosingTaskSuccessAction = createAction(
    CANCEL_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelMonthlyClosingTaskErrorAction = createAction(
    CANCEL_MONTHLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const startMonthlyClosingTaskAction = createAction(
    START_MONTHLY_CLOSING_TASK,
    props<MonthlyClosingTaskStarter>());

export const startMonthlyClosingTaskSuccessAction = createAction(
    START_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startMonthlyClosingTaskErrorAction = createAction(
    START_MONTHLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const updateMonthlyClosingAction = createAction(
    UPDATE_MONTHLY_CLOSING,
    props<MonthlyClosing>());

export const updateMonthlyClosingSuccessAction = createAction(
    UPDATE_MONTHLY_CLOSING_SUCCESS,
    props<MonthlyClosing>());

export const updateMonthlyClosingErrorAction = createAction(
    UPDATE_MONTHLY_CLOSING_ERROR,
    props<ApplicationError>());

export const removeMonthlyClosingTaskAction = createAction(
    REMOVE_MONTHLY_CLOSING_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeMonthlyClosingTaskSuccessAction = createAction(
    REMOVE_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeMonthlyClosingTaskErrorAction = createAction(
    REMOVE_MONTHLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const queryMonthlyClosingTaskAction = createAction(
    QUERY_MONTHLY_CLOSING_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryMonthlyClosingTaskSuccessAction = createAction(
    QUERY_MONTHLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryMonthlyClosingTaskErrorAction = createAction(
    QUERY_MONTHLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const newMonthlyClosingTaskAction = createAction(
    NEW_MONTHLY_CLOSING_TASK);

export const reloadMonthlyClosingPageAction = createAction(
    RELOAD_MONTHLY_CLOSING_PAGE);

export const loadMonthlyClosingAction = createAction(
    LOAD_MONTHLY_CLOSING,
    props<MonthlyClosing>());

export const resetMonthlyClosingAction = createAction(
    RESET_MONTHLY_CLOSING);

//  transaction

// export const findMonthlyClosingTransactionsAction = createAction(
//     FIND_MONTHLY_CLOSING_TRANSACTIONS,
//     props<MonthlyClosing>());
//
// export const findMonthlyClosingTransactionsSuccessAction = createAction(
//     FIND_MONTHLY_CLOSING_TRANSACTIONS_SUCCESS,
//     props<{ transactions: MonthlyClosingTransaction[] }>());
//
// export const findMonthlyClosingTransactionsErrorAction = createAction(
//     FIND_MONTHLY_CLOSING_TRANSACTIONS_ERROR,
//     props<ApplicationError>());
//
// export const addMonthlyClosingTransactionAction = createAction(
//     ADD_MONTHLY_CLOSING_TRANSACTION,
//     props<{ journal: MonthlyClosing, transaction: MonthlyClosingTransaction }>());
//
// export const addMonthlyClosingTransactionSuccessAction = createAction(
//     ADD_MONTHLY_CLOSING_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const addMonthlyClosingTransactionErrorAction = createAction(
//     ADD_MONTHLY_CLOSING_TRANSACTION_ERROR,
//     props<ApplicationError>());
//
// export const updateMonthlyClosingTransactionAction = createAction(
//     UPDATE_MONTHLY_CLOSING_TRANSACTION,
//     props<{ journal: MonthlyClosing, transaction: MonthlyClosingTransaction }>());
//
// export const updateMonthlyClosingTransactionSuccessAction = createAction(
//     UPDATE_MONTHLY_CLOSING_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const updateMonthlyClosingTransactionErrorAction = createAction(
//     UPDATE_MONTHLY_CLOSING_TRANSACTION_ERROR,
//     props<ApplicationError>());
//
// export const deleteMonthlyClosingTransactionAction = createAction(
//     DELETE_MONTHLY_CLOSING_TRANSACTION,
//     props<{ journal: MonthlyClosing, transaction: MonthlyClosingTransaction }>());
//
// export const deleteMonthlyClosingTransactionSuccessAction = createAction(
//     DELETE_MONTHLY_CLOSING_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const deleteMonthlyClosingTransactionErrorAction = createAction(
//     DELETE_MONTHLY_CLOSING_TRANSACTION_ERROR,
//     props<ApplicationError>());

