import {createAction, props} from '@ngrx/store';
import {
    WithdrawalAmendment,
    WithdrawalAmendmentRecordSummary,
    WithdrawalAmendmentRecordSummaryResult,
    WithdrawalAmendmentResult,
    WithdrawalAmendmentTaskSummary,
    WithdrawalAmendmentTaskSummaryResult
} from '@app/shared/models/withdrawal-amendment.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {WithdrawalAmendmentTaskStarter} from "@app/shared/models/withdrawal-amendment-task-starter.model";

export const FIND_ASSIGNED_WITHDRAWAL_AMENDMENTS = '[WithdrawalAmendment] Find Assigned WithdrawalAmendments';
export const FIND_ASSIGNED_WITHDRAWAL_AMENDMENTS_SUCCESS = '[WithdrawalAmendment] Find Assigned WithdrawalAmendments Success';
export const FIND_ASSIGNED_WITHDRAWAL_AMENDMENTS_ERROR = '[WithdrawalAmendment] Find Assigned WithdrawalAmendments Error';
export const FIND_POOLED_WITHDRAWAL_AMENDMENTS = '[WithdrawalAmendment] Find Pooled WithdrawalAmendments';
export const FIND_POOLED_WITHDRAWAL_AMENDMENTS_SUCCESS = '[WithdrawalAmendment] Find Pooled WithdrawalAmendments Success';
export const FIND_POOLED_WITHDRAWAL_AMENDMENTS_ERROR = '[WithdrawalAmendment] Find Pooled WithdrawalAmendments Error';

export const FIND_RECORD_WITHDRAWAL_AMENDMENTS = '[WithdrawalAmendment] Find Archived WithdrawalAmendments';
export const FIND_RECORD_WITHDRAWAL_AMENDMENTS_SUCCESS = '[WithdrawalAmendment] Find Archived WithdrawalAmendments Success';
export const FIND_RECORD_WITHDRAWAL_AMENDMENTS_ERROR = '[WithdrawalAmendment] Find Archived WithdrawalAmendments Error';

export const FIND_ARCHIVED_WITHDRAWAL_AMENDMENTS = '[WithdrawalAmendment] Find Archived WithdrawalAmendments';
export const FIND_ARCHIVED_WITHDRAWAL_AMENDMENTS_SUCCESS = '[WithdrawalAmendment] Find Archived WithdrawalAmendments Success';
export const FIND_ARCHIVED_WITHDRAWAL_AMENDMENTS_ERROR = '[WithdrawalAmendment] Find Archived WithdrawalAmendments Error';

export const COUNT_ASSIGNED_WITHDRAWAL_AMENDMENT = '[WithdrawalAmendment] Count Assigned WithdrawalAmendments';
export const COUNT_ASSIGNED_WITHDRAWAL_AMENDMENT_SUCCESS = '[WithdrawalAmendment] Count Assigned WithdrawalAmendments Success';
export const COUNT_ASSIGNED_WITHDRAWAL_AMENDMENT_ERROR = '[WithdrawalAmendment] Count Assigned WithdrawalAmendments Error';
export const COUNT_POOLED_WITHDRAWAL_AMENDMENT = '[WithdrawalAmendment] Count Pooled WithdrawalAmendments';
export const COUNT_POOLED_WITHDRAWAL_AMENDMENT_SUCCESS = '[WithdrawalAmendment] Count Pooled WithdrawalAmendments Success';
export const COUNT_POOLED_WITHDRAWAL_AMENDMENT_ERROR = '[WithdrawalAmendment] Count Pooled WithdrawalAmendments Error';

export const FIND_WITHDRAWAL_AMENDMENT_TASK_BY_TASK_ID = '[WithdrawalAmendment] Find WithdrawalAmendment Task By Task Id';
export const FIND_WITHDRAWAL_AMENDMENT_TASK_BY_TASK_ID_SUCCESS = '[WithdrawalAmendment] Find WithdrawalAmendment Task By Task Id Success';
export const FIND_WITHDRAWAL_AMENDMENT_TASK_BY_TASK_ID_ERROR = '[WithdrawalAmendment] Find WithdrawalAmendment Task By Task Id Error';
export const FIND_WITHDRAWAL_AMENDMENT_RECORD_BY_RECORD_ID = '[WithdrawalAmendment] Find WithdrawalAmendment Record By Record Id';
export const FIND_WITHDRAWAL_AMENDMENT_RECORD_BY_RECORD_ID_SUCCESS = '[WithdrawalAmendment] Find WithdrawalAmendment Record By Record Id Success';
export const FIND_WITHDRAWAL_AMENDMENT_RECORD_BY_RECORD_ID_ERROR = '[WithdrawalAmendment] Find WithdrawalAmendment Record By Record Id Error';
export const START_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Start WithdrawalAmendment Task';
export const START_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Start WithdrawalAmendment Task Success';
export const START_WITHDRAWAL_AMENDMENT_TASK_ERROR = '[WithdrawalAmendment] Start WithdrawalAmendment Task Error';
export const CLAIM_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Claim WithdrawalAmendment Task';
export const CLAIM_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Claim WithdrawalAmendment Task Success';
export const RELEASE_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Release WithdrawalAmendment Task';
export const RELEASE_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Release WithdrawalAmendment Task Success';
export const COMPLETE_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Complete WithdrawalAmendment Task';
export const COMPLETE_AND_PRINT_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Complete And Print WithdrawalAmendment Task';
export const COMPLETE_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Complete WithdrawalAmendment Task Success';
export const COMPLETE_WITHDRAWAL_AMENDMENT_TASK_ERROR = '[WithdrawalAmendment] Complete WithdrawalAmendment Task Error';
export const CANCEL_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Cancel WithdrawalAmendment Task';
export const CANCEL_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Cancel WithdrawalAmendment Task Success';
export const CANCEL_WITHDRAWAL_AMENDMENT_TASK_ERROR = '[WithdrawalAmendment] Cancel WithdrawalAmendment Task Error';
export const REMOVE_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Remove WithdrawalAmendment Task';
export const REMOVE_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Remove WithdrawalAmendment Task Success';
export const REMOVE_WITHDRAWAL_AMENDMENT_TASK_ERROR = '[WithdrawalAmendment] Remove WithdrawalAmendment Task Error';

export const FIND_PAGED_WITHDRAWAL_AMENDMENTS = '[WithdrawalAmendment] Find Paged WithdrawalAmendments';
export const FIND_PAGED_WITHDRAWAL_AMENDMENTS_SUCCESS = '[WithdrawalAmendment] Find Paged WithdrawalAmendments Success';
export const FIND_PAGED_WITHDRAWAL_AMENDMENTS_ERROR = '[WithdrawalAmendment] Find Paged WithdrawalAmendments Error';
export const FIND_WITHDRAWAL_AMENDMENT_BY_REFERENCE_NO = '[WithdrawalAmendment] Find Assigned WithdrawalAmendment By Reference No';
export const FIND_WITHDRAWAL_AMENDMENT_BY_REFERENCE_NO_SUCCESS = '[WithdrawalAmendment] Find Assigned WithdrawalAmendment By Reference No Success';
export const FIND_WITHDRAWAL_AMENDMENT_BY_REFERENCE_NO_ERROR = '[WithdrawalAmendment] Find Assigned WithdrawalAmendment By Reference No Error';
export const UPDATE_WITHDRAWAL_AMENDMENT = '[WithdrawalAmendment] Update WithdrawalAmendment';
export const UPDATE_WITHDRAWAL_AMENDMENT_SUCCESS = '[WithdrawalAmendment] Update WithdrawalAmendment Success';
export const UPDATE_WITHDRAWAL_AMENDMENT_ERROR = '[WithdrawalAmendment] Update WithdrawalAmendment Error';

export const QUERY_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] Query WithdrawalAmendment task';
export const QUERY_WITHDRAWAL_AMENDMENT_TASK_SUCCESS = '[WithdrawalAmendment] Query WithdrawalAmendment task success';
export const QUERY_WITHDRAWAL_AMENDMENT_TASK_ERROR = '[WithdrawalAmendment] Query WithdrawalAmendment task error';
export const NEW_WITHDRAWAL_AMENDMENT_TASK = '[WithdrawalAmendment] New WithdrawalAmendment';
export const RELOAD_WITHDRAWAL_AMENDMENT_PAGE = '[WithdrawalAmendment] Reload WithdrawalAmendment page';
export const LOAD_WITHDRAWAL_AMENDMENT = '[WithdrawalAmendment] Load WithdrawalAmendment';
export const RESET_WITHDRAWAL_AMENDMENT = '[WithdrawalAmendment] Reset WithdrawalAmendment';


export const findWithdrawalAmendmentByReferenceNoAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findWithdrawalAmendmentByReferenceNoSuccessAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_BY_REFERENCE_NO_SUCCESS,
    props<WithdrawalAmendment>());

export const findWithdrawalAmendmentByReferenceNoErrorAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordWithdrawalAmendmentsAction = createAction(
    FIND_RECORD_WITHDRAWAL_AMENDMENTS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordWithdrawalAmendmentsSuccessAction = createAction(
    FIND_RECORD_WITHDRAWAL_AMENDMENTS_SUCCESS,
    props<WithdrawalAmendmentRecordSummaryResult>());

export const findRecordWithdrawalAmendmentsErrorAction = createAction(
    FIND_RECORD_WITHDRAWAL_AMENDMENTS_ERROR,
    props<ApplicationError>());

export const findAssignedWithdrawalAmendmentsAction = createAction(
    FIND_ASSIGNED_WITHDRAWAL_AMENDMENTS,
    props<{ filter?: string, page?: number }>());

export const findAssignedWithdrawalAmendmentsSuccessAction = createAction(
    FIND_ASSIGNED_WITHDRAWAL_AMENDMENTS_SUCCESS,
    props<WithdrawalAmendmentTaskSummaryResult>());

export const findAssignedWithdrawalAmendmentsErrorAction = createAction(
    FIND_ASSIGNED_WITHDRAWAL_AMENDMENTS_ERROR,
    props<ApplicationError>());

export const findPooledWithdrawalAmendmentsAction = createAction(
    FIND_POOLED_WITHDRAWAL_AMENDMENTS,
    props<{ filter: string, page: number }>());

export const findPooledWithdrawalAmendmentsSuccessAction = createAction(
    FIND_POOLED_WITHDRAWAL_AMENDMENTS_SUCCESS,
    props<WithdrawalAmendmentTaskSummaryResult>());

export const findPooledWithdrawalAmendmentsErrorAction = createAction(
    FIND_POOLED_WITHDRAWAL_AMENDMENTS_ERROR,
    props<ApplicationError>());

export const findArchivedWithdrawalAmendmentsAction = createAction(
    FIND_ARCHIVED_WITHDRAWAL_AMENDMENTS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedWithdrawalAmendmentsSuccessAction = createAction(
    FIND_ARCHIVED_WITHDRAWAL_AMENDMENTS_SUCCESS,
    props<WithdrawalAmendmentRecordSummaryResult>());

export const findArchivedWithdrawalAmendmentsErrorAction = createAction(
    FIND_ARCHIVED_WITHDRAWAL_AMENDMENTS_ERROR,
    props<ApplicationError>());

export const countAssignedWithdrawalAmendmentAction = createAction(
    COUNT_ASSIGNED_WITHDRAWAL_AMENDMENT);

export const countAssignedWithdrawalAmendmentSuccessAction = createAction(
    COUNT_ASSIGNED_WITHDRAWAL_AMENDMENT_SUCCESS,
    props<{ count: number }>());

export const countAssignedWithdrawalAmendmentErrorAction = createAction(
    COUNT_ASSIGNED_WITHDRAWAL_AMENDMENT_ERROR,
    props<ApplicationError>());

export const countPooledWithdrawalAmendmentAction = createAction(
    COUNT_POOLED_WITHDRAWAL_AMENDMENT);

export const countPooledWithdrawalAmendmentSuccessAction = createAction(
    COUNT_POOLED_WITHDRAWAL_AMENDMENT_SUCCESS,
    props<{ count: number }>());

export const countPooledWithdrawalAmendmentErrorAction = createAction(
    COUNT_POOLED_WITHDRAWAL_AMENDMENT_ERROR,
    props<ApplicationError>());

export const findPagedWithdrawalAmendmentsAction = createAction(
    FIND_PAGED_WITHDRAWAL_AMENDMENTS,
    props<{ filter: string, page: number }>());

export const findPagedWithdrawalAmendmentsSuccessAction = createAction(
    FIND_PAGED_WITHDRAWAL_AMENDMENTS_SUCCESS,
    props<WithdrawalAmendmentResult>());

export const findPagedWithdrawalAmendmentsErrorAction = createAction(
    FIND_PAGED_WITHDRAWAL_AMENDMENTS_ERROR,
    props<ApplicationError>());

export const findWithdrawalAmendmentTaskByTaskIdAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findWithdrawalAmendmentTaskByTaskIdSuccessAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_TASK_BY_TASK_ID_SUCCESS,
    props<WithdrawalAmendmentTaskSummary>());

export const findWithdrawalAmendmentTaskByTaskIdErrorAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findWithdrawalAmendmentRecordByRecordIdAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findWithdrawalAmendmentRecordByRecordIdSuccessAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_RECORD_BY_RECORD_ID_SUCCESS,
    props<WithdrawalAmendmentRecordSummary>());

export const findWithdrawalAmendmentRecordByRecordIdErrorAction = createAction(
    FIND_WITHDRAWAL_AMENDMENT_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimWithdrawalAmendmentTaskAction = createAction(
    CLAIM_WITHDRAWAL_AMENDMENT_TASK,
    props<{ taskId: string }>());

export const claimWithdrawalAmendmentTaskSuccessAction = createAction(
    CLAIM_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseWithdrawalAmendmentTaskAction = createAction(
    RELEASE_WITHDRAWAL_AMENDMENT_TASK,
    props<{ taskId: string }>());

export const releaseWithdrawalAmendmentTaskSuccessAction = createAction(
    RELEASE_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeWithdrawalAmendmentTaskAction = createAction(
    COMPLETE_WITHDRAWAL_AMENDMENT_TASK,
    props<{ taskId: string }>());

export const completeWithdrawalAmendmentTaskSuccessAction = createAction(
    COMPLETE_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelWithdrawalAmendmentTaskAction = createAction(
    CANCEL_WITHDRAWAL_AMENDMENT_TASK,
    props<WithdrawalAmendmentTaskSummary>());

export const cancelWithdrawalAmendmentTaskSuccessAction = createAction(
    CANCEL_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelWithdrawalAmendmentTaskErrorAction = createAction(
    CANCEL_WITHDRAWAL_AMENDMENT_TASK_ERROR,
    props<ApplicationError>());

export const startWithdrawalAmendmentTaskAction = createAction(
    START_WITHDRAWAL_AMENDMENT_TASK,
    props<WithdrawalAmendmentTaskStarter>());

export const startWithdrawalAmendmentTaskSuccessAction = createAction(
    START_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startWithdrawalAmendmentTaskErrorAction = createAction(
    START_WITHDRAWAL_AMENDMENT_TASK_ERROR,
    props<ApplicationError>());

export const updateWithdrawalAmendmentAction = createAction(
    UPDATE_WITHDRAWAL_AMENDMENT,
    props<WithdrawalAmendment>());

export const updateWithdrawalAmendmentSuccessAction = createAction(
    UPDATE_WITHDRAWAL_AMENDMENT_SUCCESS,
    props<WithdrawalAmendment>());

export const updateWithdrawalAmendmentErrorAction = createAction(
    UPDATE_WITHDRAWAL_AMENDMENT_ERROR,
    props<ApplicationError>());

export const removeWithdrawalAmendmentTaskAction = createAction(
    REMOVE_WITHDRAWAL_AMENDMENT_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeWithdrawalAmendmentTaskSuccessAction = createAction(
    REMOVE_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeWithdrawalAmendmentTaskErrorAction = createAction(
    REMOVE_WITHDRAWAL_AMENDMENT_TASK_ERROR,
    props<ApplicationError>());

export const queryWithdrawalAmendmentTaskAction = createAction(
    QUERY_WITHDRAWAL_AMENDMENT_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryWithdrawalAmendmentTaskSuccessAction = createAction(
    QUERY_WITHDRAWAL_AMENDMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryWithdrawalAmendmentTaskErrorAction = createAction(
    QUERY_WITHDRAWAL_AMENDMENT_TASK_ERROR,
    props<ApplicationError>());

export const newWithdrawalAmendmentTaskAction = createAction(
    NEW_WITHDRAWAL_AMENDMENT_TASK);

export const reloadWithdrawalAmendmentPageAction = createAction(
    RELOAD_WITHDRAWAL_AMENDMENT_PAGE);

export const loadWithdrawalAmendmentAction = createAction(
    LOAD_WITHDRAWAL_AMENDMENT,
    props<WithdrawalAmendment>());

export const resetWithdrawalAmendmentAction = createAction(
    RESET_WITHDRAWAL_AMENDMENT);
