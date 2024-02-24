import {createAction, props} from '@ngrx/store';
import {
    YearlyClosing,
    YearlyClosingRecordSummary,
    YearlyClosingRecordSummaryResult,
    YearlyClosingResult,
    YearlyClosingTaskSummary,
    YearlyClosingTaskSummaryResult
} from '@app/shared/models/yearly-closing.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {YearlyClosingTaskStarter} from "@app/shared/models/yearly-closing-task-starter.model";

export const FIND_ASSIGNED_YEARLY_CLOSINGS = '[YearlyClosing] Find Assigned YearlyClosings';
export const FIND_ASSIGNED_YEARLY_CLOSINGS_SUCCESS = '[YearlyClosing] Find Assigned YearlyClosings Success';
export const FIND_ASSIGNED_YEARLY_CLOSINGS_ERROR = '[YearlyClosing] Find Assigned YearlyClosings Error';
export const FIND_POOLED_YEARLY_CLOSINGS = '[YearlyClosing] Find Pooled YearlyClosings';
export const FIND_POOLED_YEARLY_CLOSINGS_SUCCESS = '[YearlyClosing] Find Pooled YearlyClosings Success';
export const FIND_POOLED_YEARLY_CLOSINGS_ERROR = '[YearlyClosing] Find Pooled YearlyClosings Error';

export const FIND_RECORD_YEARLY_CLOSINGS = '[YearlyClosing] Find Archived YearlyClosings';
export const FIND_RECORD_YEARLY_CLOSINGS_SUCCESS = '[YearlyClosing] Find Archived YearlyClosings Success';
export const FIND_RECORD_YEARLY_CLOSINGS_ERROR = '[YearlyClosing] Find Archived YearlyClosings Error';

export const FIND_ARCHIVED_YEARLY_CLOSINGS = '[YearlyClosing] Find Archived YearlyClosings';
export const FIND_ARCHIVED_YEARLY_CLOSINGS_SUCCESS = '[YearlyClosing] Find Archived YearlyClosings Success';
export const FIND_ARCHIVED_YEARLY_CLOSINGS_ERROR = '[YearlyClosing] Find Archived YearlyClosings Error';

export const COUNT_ASSIGNED_YEARLY_CLOSING = '[YearlyClosing] Count Assigned YearlyClosings';
export const COUNT_ASSIGNED_YEARLY_CLOSING_SUCCESS = '[YearlyClosing] Count Assigned YearlyClosings Success';
export const COUNT_ASSIGNED_YEARLY_CLOSING_ERROR = '[YearlyClosing] Count Assigned YearlyClosings Error';
export const COUNT_POOLED_YEARLY_CLOSING = '[YearlyClosing] Count Pooled YearlyClosings';
export const COUNT_POOLED_YEARLY_CLOSING_SUCCESS = '[YearlyClosing] Count Pooled YearlyClosings Success';
export const COUNT_POOLED_YEARLY_CLOSING_ERROR = '[YearlyClosing] Count Pooled YearlyClosings Error';

export const FIND_YEARLY_CLOSING_TASK_BY_TASK_ID = '[YearlyClosing] Find YearlyClosing Task By Task Id';
export const FIND_YEARLY_CLOSING_TASK_BY_TASK_ID_SUCCESS = '[YearlyClosing] Find YearlyClosing Task By Task Id Success';
export const FIND_YEARLY_CLOSING_TASK_BY_TASK_ID_ERROR = '[YearlyClosing] Find YearlyClosing Task By Task Id Error';
export const FIND_YEARLY_CLOSING_RECORD_BY_RECORD_ID = '[YearlyClosing] Find YearlyClosing Record By Record Id';
export const FIND_YEARLY_CLOSING_RECORD_BY_RECORD_ID_SUCCESS = '[YearlyClosing] Find YearlyClosing Record By Record Id Success';
export const FIND_YEARLY_CLOSING_RECORD_BY_RECORD_ID_ERROR = '[YearlyClosing] Find YearlyClosing Record By Record Id Error';
export const START_YEARLY_CLOSING_TASK = '[YearlyClosing] Start YearlyClosing Task';
export const START_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Start YearlyClosing Task Success';
export const START_YEARLY_CLOSING_TASK_ERROR = '[YearlyClosing] Start YearlyClosing Task Error';
export const CLAIM_YEARLY_CLOSING_TASK = '[YearlyClosing] Claim YearlyClosing Task';
export const CLAIM_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Claim YearlyClosing Task Success';
export const RELEASE_YEARLY_CLOSING_TASK = '[YearlyClosing] Release YearlyClosing Task';
export const RELEASE_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Release YearlyClosing Task Success';
export const COMPLETE_YEARLY_CLOSING_TASK = '[YearlyClosing] Complete YearlyClosing Task';
export const COMPLETE_AND_PRINT_YEARLY_CLOSING_TASK = '[YearlyClosing] Complete And Print YearlyClosing Task';
export const COMPLETE_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Complete YearlyClosing Task Success';
export const COMPLETE_YEARLY_CLOSING_TASK_ERROR = '[YearlyClosing] Complete YearlyClosing Task Error';
export const CANCEL_YEARLY_CLOSING_TASK = '[YearlyClosing] Cancel YearlyClosing Task';
export const CANCEL_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Cancel YearlyClosing Task Success';
export const CANCEL_YEARLY_CLOSING_TASK_ERROR = '[YearlyClosing] Cancel YearlyClosing Task Error';
export const REMOVE_YEARLY_CLOSING_TASK = '[YearlyClosing] Remove YearlyClosing Task';
export const REMOVE_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Remove YearlyClosing Task Success';
export const REMOVE_YEARLY_CLOSING_TASK_ERROR = '[YearlyClosing] Remove YearlyClosing Task Error';

export const FIND_PAGED_YEARLY_CLOSINGS = '[YearlyClosing] Find Paged YearlyClosings';
export const FIND_PAGED_YEARLY_CLOSINGS_SUCCESS = '[YearlyClosing] Find Paged YearlyClosings Success';
export const FIND_PAGED_YEARLY_CLOSINGS_ERROR = '[YearlyClosing] Find Paged YearlyClosings Error';
export const FIND_YEARLY_CLOSING_BY_REFERENCE_NO = '[YearlyClosing] Find Assigned YearlyClosing By Reference No';
export const FIND_YEARLY_CLOSING_BY_REFERENCE_NO_SUCCESS = '[YearlyClosing] Find Assigned YearlyClosing By Reference No Success';
export const FIND_YEARLY_CLOSING_BY_REFERENCE_NO_ERROR = '[YearlyClosing] Find Assigned YearlyClosing By Reference No Error';
export const UPDATE_YEARLY_CLOSING = '[YearlyClosing] Update YearlyClosing';
export const UPDATE_YEARLY_CLOSING_SUCCESS = '[YearlyClosing] Update YearlyClosing Success';
export const UPDATE_YEARLY_CLOSING_ERROR = '[YearlyClosing] Update YearlyClosing Error';

export const QUERY_YEARLY_CLOSING_TASK = '[YearlyClosing] Query YearlyClosing task';
export const QUERY_YEARLY_CLOSING_TASK_SUCCESS = '[YearlyClosing] Query YearlyClosing task success';
export const QUERY_YEARLY_CLOSING_TASK_ERROR = '[YearlyClosing] Query YearlyClosing task error';
export const NEW_YEARLY_CLOSING_TASK = '[YearlyClosing] New YearlyClosing';
export const RELOAD_YEARLY_CLOSING_PAGE = '[YearlyClosing] Reload YearlyClosing page';
export const LOAD_YEARLY_CLOSING = '[YearlyClosing] Load YearlyClosing';
export const RESET_YEARLY_CLOSING = '[YearlyClosing] Reset YearlyClosing';

// transaction
export const FIND_YEARLY_CLOSING_TRANSACTIONS = '[YearlyClosing] Find YearlyClosing Transaction';
export const FIND_YEARLY_CLOSING_TRANSACTIONS_SUCCESS = '[YearlyClosing] Find YearlyClosing Transaction  Success';
export const FIND_YEARLY_CLOSING_TRANSACTIONS_ERROR = '[YearlyClosing] Find YearlyClosing Transaction  Error';
export const ADD_YEARLY_CLOSING_TRANSACTION = '[YearlyClosing] Add YearlyClosing Transaction';
export const ADD_YEARLY_CLOSING_TRANSACTION_SUCCESS = '[YearlyClosing] Add YearlyClosing Transaction  Success';
export const ADD_YEARLY_CLOSING_TRANSACTION_ERROR = '[YearlyClosing] Add YearlyClosing Transaction  Error';
export const UPDATE_YEARLY_CLOSING_TRANSACTION = '[YearlyClosing] Update YearlyClosing Transaction';
export const UPDATE_YEARLY_CLOSING_TRANSACTION_SUCCESS = '[YearlyClosing] Update YearlyClosing Transaction  Success';
export const UPDATE_YEARLY_CLOSING_TRANSACTION_ERROR = '[YearlyClosing] Update YearlyClosing Transaction  Error';
export const DELETE_YEARLY_CLOSING_TRANSACTION = '[YearlyClosing] Delete YearlyClosing Transaction';
export const DELETE_YEARLY_CLOSING_TRANSACTION_SUCCESS = '[YearlyClosing] Delete YearlyClosing Transaction  Success';
export const DELETE_YEARLY_CLOSING_TRANSACTION_ERROR = '[YearlyClosing] Delete YearlyClosing Transaction  Error';

export const findYearlyClosingByReferenceNoAction = createAction(
    FIND_YEARLY_CLOSING_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findYearlyClosingByReferenceNoSuccessAction = createAction(
    FIND_YEARLY_CLOSING_BY_REFERENCE_NO_SUCCESS,
    props<YearlyClosing>());

export const findYearlyClosingByReferenceNoErrorAction = createAction(
    FIND_YEARLY_CLOSING_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordYearlyClosingsAction = createAction(
    FIND_RECORD_YEARLY_CLOSINGS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordYearlyClosingsSuccessAction = createAction(
    FIND_RECORD_YEARLY_CLOSINGS_SUCCESS,
    props<YearlyClosingRecordSummaryResult>());

export const findRecordYearlyClosingsErrorAction = createAction(
    FIND_RECORD_YEARLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findAssignedYearlyClosingsAction = createAction(
    FIND_ASSIGNED_YEARLY_CLOSINGS,
    props<{ filter?: string, page?: number }>());

export const findAssignedYearlyClosingsSuccessAction = createAction(
    FIND_ASSIGNED_YEARLY_CLOSINGS_SUCCESS,
    props<YearlyClosingTaskSummaryResult>());

export const findAssignedYearlyClosingsErrorAction = createAction(
    FIND_ASSIGNED_YEARLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findPooledYearlyClosingsAction = createAction(
    FIND_POOLED_YEARLY_CLOSINGS,
    props<{ filter: string, page: number }>());

export const findPooledYearlyClosingsSuccessAction = createAction(
    FIND_POOLED_YEARLY_CLOSINGS_SUCCESS,
    props<YearlyClosingTaskSummaryResult>());

export const findPooledYearlyClosingsErrorAction = createAction(
    FIND_POOLED_YEARLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findArchivedYearlyClosingsAction = createAction(
    FIND_ARCHIVED_YEARLY_CLOSINGS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedYearlyClosingsSuccessAction = createAction(
    FIND_ARCHIVED_YEARLY_CLOSINGS_SUCCESS,
    props<YearlyClosingRecordSummaryResult>());

export const findArchivedYearlyClosingsErrorAction = createAction(
    FIND_ARCHIVED_YEARLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const countAssignedYearlyClosingAction = createAction(
    COUNT_ASSIGNED_YEARLY_CLOSING);

export const countAssignedYearlyClosingSuccessAction = createAction(
    COUNT_ASSIGNED_YEARLY_CLOSING_SUCCESS,
    props<{ count: number }>());

export const countAssignedYearlyClosingErrorAction = createAction(
    COUNT_ASSIGNED_YEARLY_CLOSING_ERROR,
    props<ApplicationError>());

export const countPooledYearlyClosingAction = createAction(
    COUNT_POOLED_YEARLY_CLOSING);

export const countPooledYearlyClosingSuccessAction = createAction(
    COUNT_POOLED_YEARLY_CLOSING_SUCCESS,
    props<{ count: number }>());

export const countPooledYearlyClosingErrorAction = createAction(
    COUNT_POOLED_YEARLY_CLOSING_ERROR,
    props<ApplicationError>());

export const findPagedYearlyClosingsAction = createAction(
    FIND_PAGED_YEARLY_CLOSINGS,
    props<{ filter: string, page: number }>());

export const findPagedYearlyClosingsSuccessAction = createAction(
    FIND_PAGED_YEARLY_CLOSINGS_SUCCESS,
    props<YearlyClosingResult>());

export const findPagedYearlyClosingsErrorAction = createAction(
    FIND_PAGED_YEARLY_CLOSINGS_ERROR,
    props<ApplicationError>());

export const findYearlyClosingTaskByTaskIdAction = createAction(
    FIND_YEARLY_CLOSING_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findYearlyClosingTaskByTaskIdSuccessAction = createAction(
    FIND_YEARLY_CLOSING_TASK_BY_TASK_ID_SUCCESS,
    props<YearlyClosingTaskSummary>());

export const findYearlyClosingTaskByTaskIdErrorAction = createAction(
    FIND_YEARLY_CLOSING_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findYearlyClosingRecordByRecordIdAction = createAction(
    FIND_YEARLY_CLOSING_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findYearlyClosingRecordByRecordIdSuccessAction = createAction(
    FIND_YEARLY_CLOSING_RECORD_BY_RECORD_ID_SUCCESS,
    props<YearlyClosingRecordSummary>());

export const findYearlyClosingRecordByRecordIdErrorAction = createAction(
    FIND_YEARLY_CLOSING_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimYearlyClosingTaskAction = createAction(
    CLAIM_YEARLY_CLOSING_TASK,
    props<{ taskIds: string[] }>());

export const claimYearlyClosingTaskSuccessAction = createAction(
    CLAIM_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseYearlyClosingTaskAction = createAction(
    RELEASE_YEARLY_CLOSING_TASK,
    props<{ taskId: string }>());

export const releaseYearlyClosingTaskSuccessAction = createAction(
    RELEASE_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeYearlyClosingTaskAction = createAction(
    COMPLETE_YEARLY_CLOSING_TASK,
    props<{ taskId: string }>());

export const completeYearlyClosingTaskSuccessAction = createAction(
    COMPLETE_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelYearlyClosingTaskAction = createAction(
    CANCEL_YEARLY_CLOSING_TASK,
    props<YearlyClosingTaskSummary>());

export const cancelYearlyClosingTaskSuccessAction = createAction(
    CANCEL_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelYearlyClosingTaskErrorAction = createAction(
    CANCEL_YEARLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const startYearlyClosingTaskAction = createAction(
    START_YEARLY_CLOSING_TASK,
    props<YearlyClosingTaskStarter>());

export const startYearlyClosingTaskSuccessAction = createAction(
    START_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startYearlyClosingTaskErrorAction = createAction(
    START_YEARLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const updateYearlyClosingAction = createAction(
    UPDATE_YEARLY_CLOSING,
    props<YearlyClosing>());

export const updateYearlyClosingSuccessAction = createAction(
    UPDATE_YEARLY_CLOSING_SUCCESS,
    props<YearlyClosing>());

export const updateYearlyClosingErrorAction = createAction(
    UPDATE_YEARLY_CLOSING_ERROR,
    props<ApplicationError>());

export const removeYearlyClosingTaskAction = createAction(
    REMOVE_YEARLY_CLOSING_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeYearlyClosingTaskSuccessAction = createAction(
    REMOVE_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeYearlyClosingTaskErrorAction = createAction(
    REMOVE_YEARLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const queryYearlyClosingTaskAction = createAction(
    QUERY_YEARLY_CLOSING_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryYearlyClosingTaskSuccessAction = createAction(
    QUERY_YEARLY_CLOSING_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryYearlyClosingTaskErrorAction = createAction(
    QUERY_YEARLY_CLOSING_TASK_ERROR,
    props<ApplicationError>());

export const newYearlyClosingTaskAction = createAction(
    NEW_YEARLY_CLOSING_TASK);

export const reloadYearlyClosingPageAction = createAction(
    RELOAD_YEARLY_CLOSING_PAGE);

export const loadYearlyClosingAction = createAction(
    LOAD_YEARLY_CLOSING,
    props<YearlyClosing>());

export const resetYearlyClosingAction = createAction(
    RESET_YEARLY_CLOSING);

//  transaction

// export const findYearlyClosingTransactionsAction = createAction(
//     FIND_YEARLY_CLOSING_TRANSACTIONS,
//     props<YearlyClosing>());
//
// export const findYearlyClosingTransactionsSuccessAction = createAction(
//     FIND_YEARLY_CLOSING_TRANSACTIONS_SUCCESS,
//     props<{ transactions: YearlyClosingTransaction[] }>());
//
// export const findYearlyClosingTransactionsErrorAction = createAction(
//     FIND_YEARLY_CLOSING_TRANSACTIONS_ERROR,
//     props<ApplicationError>());
//
// export const addYearlyClosingTransactionAction = createAction(
//     ADD_YEARLY_CLOSING_TRANSACTION,
//     props<{ journal: YearlyClosing, transaction: YearlyClosingTransaction }>());
//
// export const addYearlyClosingTransactionSuccessAction = createAction(
//     ADD_YEARLY_CLOSING_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const addYearlyClosingTransactionErrorAction = createAction(
//     ADD_YEARLY_CLOSING_TRANSACTION_ERROR,
//     props<ApplicationError>());
//
// export const updateYearlyClosingTransactionAction = createAction(
//     UPDATE_YEARLY_CLOSING_TRANSACTION,
//     props<{ journal: YearlyClosing, transaction: YearlyClosingTransaction }>());
//
// export const updateYearlyClosingTransactionSuccessAction = createAction(
//     UPDATE_YEARLY_CLOSING_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const updateYearlyClosingTransactionErrorAction = createAction(
//     UPDATE_YEARLY_CLOSING_TRANSACTION_ERROR,
//     props<ApplicationError>());
//
// export const deleteYearlyClosingTransactionAction = createAction(
//     DELETE_YEARLY_CLOSING_TRANSACTION,
//     props<{ journal: YearlyClosing, transaction: YearlyClosingTransaction }>());
//
// export const deleteYearlyClosingTransactionSuccessAction = createAction(
//     DELETE_YEARLY_CLOSING_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const deleteYearlyClosingTransactionErrorAction = createAction(
//     DELETE_YEARLY_CLOSING_TRANSACTION_ERROR,
//     props<ApplicationError>());

