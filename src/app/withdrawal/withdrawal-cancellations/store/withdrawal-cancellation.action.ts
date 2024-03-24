import {createAction, props} from '@ngrx/store';
import {
    WithdrawalCancellation,
    WithdrawalCancellationRecordSummary,
    WithdrawalCancellationRecordSummaryResult,
    WithdrawalCancellationResult,
    WithdrawalCancellationTaskSummary,
    WithdrawalCancellationTaskSummaryResult
} from '@app/shared/models/withdrawal-cancellation.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {WithdrawalCancellationTaskStarter} from "@app/shared/models/withdrawal-cancellation-task-starter.model";

export const FIND_ASSIGNED_WITHDRAWAL_CANCELLATIONS = '[WithdrawalCancellation] Find Assigned WithdrawalCancellations';
export const FIND_ASSIGNED_WITHDRAWAL_CANCELLATIONS_SUCCESS = '[WithdrawalCancellation] Find Assigned WithdrawalCancellations Success';
export const FIND_ASSIGNED_WITHDRAWAL_CANCELLATIONS_ERROR = '[WithdrawalCancellation] Find Assigned WithdrawalCancellations Error';
export const FIND_POOLED_WITHDRAWAL_CANCELLATIONS = '[WithdrawalCancellation] Find Pooled WithdrawalCancellations';
export const FIND_POOLED_WITHDRAWAL_CANCELLATIONS_SUCCESS = '[WithdrawalCancellation] Find Pooled WithdrawalCancellations Success';
export const FIND_POOLED_WITHDRAWAL_CANCELLATIONS_ERROR = '[WithdrawalCancellation] Find Pooled WithdrawalCancellations Error';

export const FIND_RECORD_WITHDRAWAL_CANCELLATIONS = '[WithdrawalCancellation] Find Archived WithdrawalCancellations';
export const FIND_RECORD_WITHDRAWAL_CANCELLATIONS_SUCCESS = '[WithdrawalCancellation] Find Archived WithdrawalCancellations Success';
export const FIND_RECORD_WITHDRAWAL_CANCELLATIONS_ERROR = '[WithdrawalCancellation] Find Archived WithdrawalCancellations Error';

export const FIND_ARCHIVED_WITHDRAWAL_CANCELLATIONS = '[WithdrawalCancellation] Find Archived WithdrawalCancellations';
export const FIND_ARCHIVED_WITHDRAWAL_CANCELLATIONS_SUCCESS = '[WithdrawalCancellation] Find Archived WithdrawalCancellations Success';
export const FIND_ARCHIVED_WITHDRAWAL_CANCELLATIONS_ERROR = '[WithdrawalCancellation] Find Archived WithdrawalCancellations Error';

export const COUNT_ASSIGNED_WITHDRAWAL_CANCELLATION = '[WithdrawalCancellation] Count Assigned WithdrawalCancellations';
export const COUNT_ASSIGNED_WITHDRAWAL_CANCELLATION_SUCCESS = '[WithdrawalCancellation] Count Assigned WithdrawalCancellations Success';
export const COUNT_ASSIGNED_WITHDRAWAL_CANCELLATION_ERROR = '[WithdrawalCancellation] Count Assigned WithdrawalCancellations Error';
export const COUNT_POOLED_WITHDRAWAL_CANCELLATION = '[WithdrawalCancellation] Count Pooled WithdrawalCancellations';
export const COUNT_POOLED_WITHDRAWAL_CANCELLATION_SUCCESS = '[WithdrawalCancellation] Count Pooled WithdrawalCancellations Success';
export const COUNT_POOLED_WITHDRAWAL_CANCELLATION_ERROR = '[WithdrawalCancellation] Count Pooled WithdrawalCancellations Error';

export const FIND_WITHDRAWAL_CANCELLATION_TASK_BY_TASK_ID = '[WithdrawalCancellation] Find WithdrawalCancellation Task By Task Id';
export const FIND_WITHDRAWAL_CANCELLATION_TASK_BY_TASK_ID_SUCCESS = '[WithdrawalCancellation] Find WithdrawalCancellation Task By Task Id Success';
export const FIND_WITHDRAWAL_CANCELLATION_TASK_BY_TASK_ID_ERROR = '[WithdrawalCancellation] Find WithdrawalCancellation Task By Task Id Error';
export const FIND_WITHDRAWAL_CANCELLATION_RECORD_BY_RECORD_ID = '[WithdrawalCancellation] Find WithdrawalCancellation Record By Record Id';
export const FIND_WITHDRAWAL_CANCELLATION_RECORD_BY_RECORD_ID_SUCCESS = '[WithdrawalCancellation] Find WithdrawalCancellation Record By Record Id Success';
export const FIND_WITHDRAWAL_CANCELLATION_RECORD_BY_RECORD_ID_ERROR = '[WithdrawalCancellation] Find WithdrawalCancellation Record By Record Id Error';
export const START_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Start WithdrawalCancellation Task';
export const START_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Start WithdrawalCancellation Task Success';
export const START_WITHDRAWAL_CANCELLATION_TASK_ERROR = '[WithdrawalCancellation] Start WithdrawalCancellation Task Error';
export const CLAIM_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Claim WithdrawalCancellation Task';
export const CLAIM_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Claim WithdrawalCancellation Task Success';
export const RELEASE_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Release WithdrawalCancellation Task';
export const RELEASE_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Release WithdrawalCancellation Task Success';
export const COMPLETE_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Complete WithdrawalCancellation Task';
export const COMPLETE_AND_PRINT_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Complete And Print WithdrawalCancellation Task';
export const COMPLETE_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Complete WithdrawalCancellation Task Success';
export const COMPLETE_WITHDRAWAL_CANCELLATION_TASK_ERROR = '[WithdrawalCancellation] Complete WithdrawalCancellation Task Error';
export const CANCEL_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Cancel WithdrawalCancellation Task';
export const CANCEL_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Cancel WithdrawalCancellation Task Success';
export const CANCEL_WITHDRAWAL_CANCELLATION_TASK_ERROR = '[WithdrawalCancellation] Cancel WithdrawalCancellation Task Error';
export const REMOVE_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Remove WithdrawalCancellation Task';
export const REMOVE_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Remove WithdrawalCancellation Task Success';
export const REMOVE_WITHDRAWAL_CANCELLATION_TASK_ERROR = '[WithdrawalCancellation] Remove WithdrawalCancellation Task Error';

export const FIND_PAGED_WITHDRAWAL_CANCELLATIONS = '[WithdrawalCancellation] Find Paged WithdrawalCancellations';
export const FIND_PAGED_WITHDRAWAL_CANCELLATIONS_SUCCESS = '[WithdrawalCancellation] Find Paged WithdrawalCancellations Success';
export const FIND_PAGED_WITHDRAWAL_CANCELLATIONS_ERROR = '[WithdrawalCancellation] Find Paged WithdrawalCancellations Error';
export const FIND_WITHDRAWAL_CANCELLATION_BY_REFERENCE_NO = '[WithdrawalCancellation] Find Assigned WithdrawalCancellation By Reference No';
export const FIND_WITHDRAWAL_CANCELLATION_BY_REFERENCE_NO_SUCCESS = '[WithdrawalCancellation] Find Assigned WithdrawalCancellation By Reference No Success';
export const FIND_WITHDRAWAL_CANCELLATION_BY_REFERENCE_NO_ERROR = '[WithdrawalCancellation] Find Assigned WithdrawalCancellation By Reference No Error';
export const UPDATE_WITHDRAWAL_CANCELLATION = '[WithdrawalCancellation] Update WithdrawalCancellation';
export const UPDATE_WITHDRAWAL_CANCELLATION_SUCCESS = '[WithdrawalCancellation] Update WithdrawalCancellation Success';
export const UPDATE_WITHDRAWAL_CANCELLATION_ERROR = '[WithdrawalCancellation] Update WithdrawalCancellation Error';

export const QUERY_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] Query WithdrawalCancellation task';
export const QUERY_WITHDRAWAL_CANCELLATION_TASK_SUCCESS = '[WithdrawalCancellation] Query WithdrawalCancellation task success';
export const QUERY_WITHDRAWAL_CANCELLATION_TASK_ERROR = '[WithdrawalCancellation] Query WithdrawalCancellation task error';
export const NEW_WITHDRAWAL_CANCELLATION_TASK = '[WithdrawalCancellation] New WithdrawalCancellation';
export const RELOAD_WITHDRAWAL_CANCELLATION_PAGE = '[WithdrawalCancellation] Reload WithdrawalCancellation page';
export const LOAD_WITHDRAWAL_CANCELLATION = '[WithdrawalCancellation] Load WithdrawalCancellation';
export const RESET_WITHDRAWAL_CANCELLATION = '[WithdrawalCancellation] Reset WithdrawalCancellation';


export const findWithdrawalCancellationByReferenceNoAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findWithdrawalCancellationByReferenceNoSuccessAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_BY_REFERENCE_NO_SUCCESS,
    props<WithdrawalCancellation>());

export const findWithdrawalCancellationByReferenceNoErrorAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordWithdrawalCancellationsAction = createAction(
    FIND_RECORD_WITHDRAWAL_CANCELLATIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordWithdrawalCancellationsSuccessAction = createAction(
    FIND_RECORD_WITHDRAWAL_CANCELLATIONS_SUCCESS,
    props<WithdrawalCancellationRecordSummaryResult>());

export const findRecordWithdrawalCancellationsErrorAction = createAction(
    FIND_RECORD_WITHDRAWAL_CANCELLATIONS_ERROR,
    props<ApplicationError>());

export const findAssignedWithdrawalCancellationsAction = createAction(
    FIND_ASSIGNED_WITHDRAWAL_CANCELLATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedWithdrawalCancellationsSuccessAction = createAction(
    FIND_ASSIGNED_WITHDRAWAL_CANCELLATIONS_SUCCESS,
    props<WithdrawalCancellationTaskSummaryResult>());

export const findAssignedWithdrawalCancellationsErrorAction = createAction(
    FIND_ASSIGNED_WITHDRAWAL_CANCELLATIONS_ERROR,
    props<ApplicationError>());

export const findPooledWithdrawalCancellationsAction = createAction(
    FIND_POOLED_WITHDRAWAL_CANCELLATIONS,
    props<{ filter: string, page: number }>());

export const findPooledWithdrawalCancellationsSuccessAction = createAction(
    FIND_POOLED_WITHDRAWAL_CANCELLATIONS_SUCCESS,
    props<WithdrawalCancellationTaskSummaryResult>());

export const findPooledWithdrawalCancellationsErrorAction = createAction(
    FIND_POOLED_WITHDRAWAL_CANCELLATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedWithdrawalCancellationsAction = createAction(
    FIND_ARCHIVED_WITHDRAWAL_CANCELLATIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedWithdrawalCancellationsSuccessAction = createAction(
    FIND_ARCHIVED_WITHDRAWAL_CANCELLATIONS_SUCCESS,
    props<WithdrawalCancellationRecordSummaryResult>());

export const findArchivedWithdrawalCancellationsErrorAction = createAction(
    FIND_ARCHIVED_WITHDRAWAL_CANCELLATIONS_ERROR,
    props<ApplicationError>());

export const countAssignedWithdrawalCancellationAction = createAction(
    COUNT_ASSIGNED_WITHDRAWAL_CANCELLATION);

export const countAssignedWithdrawalCancellationSuccessAction = createAction(
    COUNT_ASSIGNED_WITHDRAWAL_CANCELLATION_SUCCESS,
    props<{ count: number }>());

export const countAssignedWithdrawalCancellationErrorAction = createAction(
    COUNT_ASSIGNED_WITHDRAWAL_CANCELLATION_ERROR,
    props<ApplicationError>());

export const countPooledWithdrawalCancellationAction = createAction(
    COUNT_POOLED_WITHDRAWAL_CANCELLATION);

export const countPooledWithdrawalCancellationSuccessAction = createAction(
    COUNT_POOLED_WITHDRAWAL_CANCELLATION_SUCCESS,
    props<{ count: number }>());

export const countPooledWithdrawalCancellationErrorAction = createAction(
    COUNT_POOLED_WITHDRAWAL_CANCELLATION_ERROR,
    props<ApplicationError>());

export const findPagedWithdrawalCancellationsAction = createAction(
    FIND_PAGED_WITHDRAWAL_CANCELLATIONS,
    props<{ filter: string, page: number }>());

export const findPagedWithdrawalCancellationsSuccessAction = createAction(
    FIND_PAGED_WITHDRAWAL_CANCELLATIONS_SUCCESS,
    props<WithdrawalCancellationResult>());

export const findPagedWithdrawalCancellationsErrorAction = createAction(
    FIND_PAGED_WITHDRAWAL_CANCELLATIONS_ERROR,
    props<ApplicationError>());

export const findWithdrawalCancellationTaskByTaskIdAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findWithdrawalCancellationTaskByTaskIdSuccessAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_TASK_BY_TASK_ID_SUCCESS,
    props<WithdrawalCancellationTaskSummary>());

export const findWithdrawalCancellationTaskByTaskIdErrorAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findWithdrawalCancellationRecordByRecordIdAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findWithdrawalCancellationRecordByRecordIdSuccessAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<WithdrawalCancellationRecordSummary>());

export const findWithdrawalCancellationRecordByRecordIdErrorAction = createAction(
    FIND_WITHDRAWAL_CANCELLATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimWithdrawalCancellationTaskAction = createAction(
    CLAIM_WITHDRAWAL_CANCELLATION_TASK,
    props<{ taskId: string }>());

export const claimWithdrawalCancellationTaskSuccessAction = createAction(
    CLAIM_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseWithdrawalCancellationTaskAction = createAction(
    RELEASE_WITHDRAWAL_CANCELLATION_TASK,
    props<{ taskId: string }>());

export const releaseWithdrawalCancellationTaskSuccessAction = createAction(
    RELEASE_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeWithdrawalCancellationTaskAction = createAction(
    COMPLETE_WITHDRAWAL_CANCELLATION_TASK,
    props<{ taskId: string }>());

export const completeWithdrawalCancellationTaskSuccessAction = createAction(
    COMPLETE_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelWithdrawalCancellationTaskAction = createAction(
    CANCEL_WITHDRAWAL_CANCELLATION_TASK,
    props<WithdrawalCancellationTaskSummary>());

export const cancelWithdrawalCancellationTaskSuccessAction = createAction(
    CANCEL_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelWithdrawalCancellationTaskErrorAction = createAction(
    CANCEL_WITHDRAWAL_CANCELLATION_TASK_ERROR,
    props<ApplicationError>());

export const startWithdrawalCancellationTaskAction = createAction(
    START_WITHDRAWAL_CANCELLATION_TASK,
    props<WithdrawalCancellationTaskStarter>());

export const startWithdrawalCancellationTaskSuccessAction = createAction(
    START_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startWithdrawalCancellationTaskErrorAction = createAction(
    START_WITHDRAWAL_CANCELLATION_TASK_ERROR,
    props<ApplicationError>());

export const updateWithdrawalCancellationAction = createAction(
    UPDATE_WITHDRAWAL_CANCELLATION,
    props<WithdrawalCancellation>());

export const updateWithdrawalCancellationSuccessAction = createAction(
    UPDATE_WITHDRAWAL_CANCELLATION_SUCCESS,
    props<WithdrawalCancellation>());

export const updateWithdrawalCancellationErrorAction = createAction(
    UPDATE_WITHDRAWAL_CANCELLATION_ERROR,
    props<ApplicationError>());

export const removeWithdrawalCancellationTaskAction = createAction(
    REMOVE_WITHDRAWAL_CANCELLATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeWithdrawalCancellationTaskSuccessAction = createAction(
    REMOVE_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeWithdrawalCancellationTaskErrorAction = createAction(
    REMOVE_WITHDRAWAL_CANCELLATION_TASK_ERROR,
    props<ApplicationError>());

export const queryWithdrawalCancellationTaskAction = createAction(
    QUERY_WITHDRAWAL_CANCELLATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryWithdrawalCancellationTaskSuccessAction = createAction(
    QUERY_WITHDRAWAL_CANCELLATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryWithdrawalCancellationTaskErrorAction = createAction(
    QUERY_WITHDRAWAL_CANCELLATION_TASK_ERROR,
    props<ApplicationError>());

export const newWithdrawalCancellationTaskAction = createAction(
    NEW_WITHDRAWAL_CANCELLATION_TASK);

export const reloadWithdrawalCancellationPageAction = createAction(
    RELOAD_WITHDRAWAL_CANCELLATION_PAGE);

export const loadWithdrawalCancellationAction = createAction(
    LOAD_WITHDRAWAL_CANCELLATION,
    props<WithdrawalCancellation>());

export const resetWithdrawalCancellationAction = createAction(
    RESET_WITHDRAWAL_CANCELLATION);
