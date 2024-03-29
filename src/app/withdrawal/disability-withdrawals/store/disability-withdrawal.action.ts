import {createAction, props} from '@ngrx/store';
import {
    DisabilityWithdrawal,
    DisabilityWithdrawalRecordSummary,
    DisabilityWithdrawalRecordSummaryResult,
    DisabilityWithdrawalResult,
    DisabilityWithdrawalTaskSummary,
    DisabilityWithdrawalTaskSummaryResult
} from '@app/shared/models/disability-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DisabilityWithdrawalTaskStarter} from "@app/shared/models/disability-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_DISABILITY_WITHDRAWALS = '[DisabilityWithdrawal] Find Assigned DisabilityWithdrawals';
export const FIND_ASSIGNED_DISABILITY_WITHDRAWALS_SUCCESS = '[DisabilityWithdrawal] Find Assigned DisabilityWithdrawals Success';
export const FIND_ASSIGNED_DISABILITY_WITHDRAWALS_ERROR = '[DisabilityWithdrawal] Find Assigned DisabilityWithdrawals Error';
export const FIND_POOLED_DISABILITY_WITHDRAWALS = '[DisabilityWithdrawal] Find Pooled DisabilityWithdrawals';
export const FIND_POOLED_DISABILITY_WITHDRAWALS_SUCCESS = '[DisabilityWithdrawal] Find Pooled DisabilityWithdrawals Success';
export const FIND_POOLED_DISABILITY_WITHDRAWALS_ERROR = '[DisabilityWithdrawal] Find Pooled DisabilityWithdrawals Error';

export const FIND_RECORD_DISABILITY_WITHDRAWALS = '[DisabilityWithdrawal] Find Archived DisabilityWithdrawals';
export const FIND_RECORD_DISABILITY_WITHDRAWALS_SUCCESS = '[DisabilityWithdrawal] Find Archived DisabilityWithdrawals Success';
export const FIND_RECORD_DISABILITY_WITHDRAWALS_ERROR = '[DisabilityWithdrawal] Find Archived DisabilityWithdrawals Error';
export const FIND_ARCHIVED_DISABILITY_WITHDRAWALS = '[DisabilityWithdrawal] Find Archived DisabilityWithdrawals';
export const FIND_ARCHIVED_DISABILITY_WITHDRAWALS_SUCCESS = '[DisabilityWithdrawal] Find Archived DisabilityWithdrawals Success';
export const FIND_ARCHIVED_DISABILITY_WITHDRAWALS_ERROR = '[DisabilityWithdrawal] Find Archived DisabilityWithdrawals Error';

export const COUNT_ASSIGNED_DISABILITY_WITHDRAWAL = '[DisabilityWithdrawal] Count Assigned DisabilityWithdrawals';
export const COUNT_ASSIGNED_DISABILITY_WITHDRAWAL_SUCCESS = '[DisabilityWithdrawal] Count Assigned DisabilityWithdrawals Success';
export const COUNT_ASSIGNED_DISABILITY_WITHDRAWAL_ERROR = '[DisabilityWithdrawal] Count Assigned DisabilityWithdrawals Error';
export const COUNT_POOLED_DISABILITY_WITHDRAWAL = '[DisabilityWithdrawal] Count Pooled DisabilityWithdrawals';
export const COUNT_POOLED_DISABILITY_WITHDRAWAL_SUCCESS = '[DisabilityWithdrawal] Count Pooled DisabilityWithdrawals Success';
export const COUNT_POOLED_DISABILITY_WITHDRAWAL_ERROR = '[DisabilityWithdrawal] Count Pooled DisabilityWithdrawals Error';

export const FIND_DISABILITY_WITHDRAWAL_TASK_BY_TASK_ID = '[DisabilityWithdrawal] Find DisabilityWithdrawal Task By Task Id';
export const FIND_DISABILITY_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[DisabilityWithdrawal] Find DisabilityWithdrawal Task By Task Id Success';
export const FIND_DISABILITY_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[DisabilityWithdrawal] Find DisabilityWithdrawal Task By Task Id Error';
export const FIND_DISABILITY_WITHDRAWAL_RECORD_BY_RECORD_ID = '[DisabilityWithdrawal] Find DisabilityWithdrawal Record By Record Id';
export const FIND_DISABILITY_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[DisabilityWithdrawal] Find DisabilityWithdrawal Record By Record Id Success';
export const FIND_DISABILITY_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[DisabilityWithdrawal] Find DisabilityWithdrawal Record By Record Id Error';
export const START_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Start DisabilityWithdrawal Task';
export const START_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Start DisabilityWithdrawal Task Success';
export const START_DISABILITY_WITHDRAWAL_TASK_ERROR = '[DisabilityWithdrawal] Start DisabilityWithdrawal Task Error';
export const CLAIM_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Claim DisabilityWithdrawal Task';
export const CLAIM_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Claim DisabilityWithdrawal Task Success';
export const RELEASE_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Release DisabilityWithdrawal Task';
export const RELEASE_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Release DisabilityWithdrawal Task Success';
export const COMPLETE_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Complete DisabilityWithdrawal Task';
export const COMPLETE_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Complete DisabilityWithdrawal Task Success';
export const COMPLETE_DISABILITY_WITHDRAWAL_TASK_ERROR = '[DisabilityWithdrawal] Complete DisabilityWithdrawal Task Error';
export const CANCEL_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Cancel DisabilityWithdrawal Task';
export const CANCEL_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Cancel DisabilityWithdrawal Task Success';
export const CANCEL_DISABILITY_WITHDRAWAL_TASK_ERROR = '[DisabilityWithdrawal] Cancel DisabilityWithdrawal Task Error';
export const REMOVE_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Remove DisabilityWithdrawal Task';
export const REMOVE_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Remove DisabilityWithdrawal Task Success';
export const REMOVE_DISABILITY_WITHDRAWAL_TASK_ERROR = '[DisabilityWithdrawal] Remove DisabilityWithdrawal Task Error';

export const FIND_PAGED_DISABILITY_WITHDRAWALS = '[DisabilityWithdrawal] Find Paged DisabilityWithdrawals';
export const FIND_PAGED_DISABILITY_WITHDRAWALS_SUCCESS = '[DisabilityWithdrawal] Find Paged DisabilityWithdrawals Success';
export const FIND_PAGED_DISABILITY_WITHDRAWALS_ERROR = '[DisabilityWithdrawal] Find Paged DisabilityWithdrawals Error';
export const FIND_DISABILITY_WITHDRAWAL_BY_REFERENCE_NO = '[DisabilityWithdrawal] Find Assigned DisabilityWithdrawal By Reference No';
export const FIND_DISABILITY_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[DisabilityWithdrawal] Find Assigned DisabilityWithdrawal By Reference No Success';
export const FIND_DISABILITY_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[DisabilityWithdrawal] Find Assigned DisabilityWithdrawal By Reference No Error';
export const UPDATE_DISABILITY_WITHDRAWAL = '[DisabilityWithdrawal] Update DisabilityWithdrawal';
export const UPDATE_DISABILITY_WITHDRAWAL_SUCCESS = '[DisabilityWithdrawal] Update DisabilityWithdrawal Success';
export const UPDATE_DISABILITY_WITHDRAWAL_ERROR = '[DisabilityWithdrawal] Update DisabilityWithdrawal Error';

export const QUERY_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] Query DisabilityWithdrawal task';
export const QUERY_DISABILITY_WITHDRAWAL_TASK_SUCCESS = '[DisabilityWithdrawal] Query DisabilityWithdrawal task success';
export const QUERY_DISABILITY_WITHDRAWAL_TASK_ERROR = '[DisabilityWithdrawal] Query DisabilityWithdrawal task error';
export const NEW_DISABILITY_WITHDRAWAL_TASK = '[DisabilityWithdrawal] New DisabilityWithdrawal';
export const RELOAD_DISABILITY_WITHDRAWAL_PAGE = '[DisabilityWithdrawal] Reload DisabilityWithdrawal page';
export const LOAD_DISABILITY_WITHDRAWAL = '[DisabilityWithdrawal] Load DisabilityWithdrawal';
export const RESET_DISABILITY_WITHDRAWAL = '[DisabilityWithdrawal] Reset DisabilityWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[DisabilityWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[DisabilityWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[DisabilityWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[DisabilityWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[DisabilityWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[DisabilityWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[DisabilityWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[DisabilityWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[DisabilityWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[DisabilityWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[DisabilityWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[DisabilityWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[DisabilityWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[DisabilityWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[DisabilityWithdrawal] Find Withdrawal Budget By Id Error';

export const findDisabilityWithdrawalByReferenceNoAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findDisabilityWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<DisabilityWithdrawal>());

export const findDisabilityWithdrawalByReferenceNoErrorAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordDisabilityWithdrawalsAction = createAction(
    FIND_RECORD_DISABILITY_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordDisabilityWithdrawalsSuccessAction = createAction(
    FIND_RECORD_DISABILITY_WITHDRAWALS_SUCCESS,
    props<DisabilityWithdrawalRecordSummaryResult>());

export const findRecordDisabilityWithdrawalsErrorAction = createAction(
    FIND_RECORD_DISABILITY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedDisabilityWithdrawalsAction = createAction(
    FIND_ASSIGNED_DISABILITY_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedDisabilityWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_DISABILITY_WITHDRAWALS_SUCCESS,
    props<DisabilityWithdrawalTaskSummaryResult>());

export const findAssignedDisabilityWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_DISABILITY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledDisabilityWithdrawalsAction = createAction(
    FIND_POOLED_DISABILITY_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledDisabilityWithdrawalsSuccessAction = createAction(
    FIND_POOLED_DISABILITY_WITHDRAWALS_SUCCESS,
    props<DisabilityWithdrawalTaskSummaryResult>());

export const findPooledDisabilityWithdrawalsErrorAction = createAction(
    FIND_POOLED_DISABILITY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedDisabilityWithdrawalsAction = createAction(
    FIND_ARCHIVED_DISABILITY_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedDisabilityWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_DISABILITY_WITHDRAWALS_SUCCESS,
    props<DisabilityWithdrawalRecordSummaryResult>());

export const findArchivedDisabilityWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_DISABILITY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedDisabilityWithdrawalAction = createAction(
    COUNT_ASSIGNED_DISABILITY_WITHDRAWAL);

export const countAssignedDisabilityWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_DISABILITY_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedDisabilityWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_DISABILITY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledDisabilityWithdrawalAction = createAction(
    COUNT_POOLED_DISABILITY_WITHDRAWAL);

export const countPooledDisabilityWithdrawalSuccessAction = createAction(
    COUNT_POOLED_DISABILITY_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledDisabilityWithdrawalErrorAction = createAction(
    COUNT_POOLED_DISABILITY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedDisabilityWithdrawalsAction = createAction(
    FIND_PAGED_DISABILITY_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedDisabilityWithdrawalsSuccessAction = createAction(
    FIND_PAGED_DISABILITY_WITHDRAWALS_SUCCESS,
    props<DisabilityWithdrawalResult>());

export const findPagedDisabilityWithdrawalsErrorAction = createAction(
    FIND_PAGED_DISABILITY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findDisabilityWithdrawalTaskByTaskIdAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findDisabilityWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<DisabilityWithdrawalTaskSummary>());

export const findDisabilityWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findDisabilityWithdrawalRecordByRecordIdAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findDisabilityWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<DisabilityWithdrawalRecordSummary>());

export const findDisabilityWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_DISABILITY_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimDisabilityWithdrawalTaskAction = createAction(
    CLAIM_DISABILITY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimDisabilityWithdrawalTaskSuccessAction = createAction(
    CLAIM_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseDisabilityWithdrawalTaskAction = createAction(
    RELEASE_DISABILITY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseDisabilityWithdrawalTaskSuccessAction = createAction(
    RELEASE_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeDisabilityWithdrawalTaskAction = createAction(
    COMPLETE_DISABILITY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeDisabilityWithdrawalTaskSuccessAction = createAction(
    COMPLETE_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDisabilityWithdrawalTaskAction = createAction(
    CANCEL_DISABILITY_WITHDRAWAL_TASK,
    props<DisabilityWithdrawalTaskSummary>());

export const cancelDisabilityWithdrawalTaskSuccessAction = createAction(
    CANCEL_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDisabilityWithdrawalTaskErrorAction = createAction(
    CANCEL_DISABILITY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startDisabilityWithdrawalTaskAction = createAction(
    START_DISABILITY_WITHDRAWAL_TASK,
    props<DisabilityWithdrawalTaskStarter>());

export const startDisabilityWithdrawalTaskSuccessAction = createAction(
    START_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startDisabilityWithdrawalTaskErrorAction = createAction(
    START_DISABILITY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateDisabilityWithdrawalAction = createAction(
    UPDATE_DISABILITY_WITHDRAWAL,
    props<DisabilityWithdrawal>());

export const updateDisabilityWithdrawalSuccessAction = createAction(
    UPDATE_DISABILITY_WITHDRAWAL_SUCCESS,
    props<DisabilityWithdrawal>());

export const updateDisabilityWithdrawalErrorAction = createAction(
    UPDATE_DISABILITY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeDisabilityWithdrawalTaskAction = createAction(
    REMOVE_DISABILITY_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeDisabilityWithdrawalTaskSuccessAction = createAction(
    REMOVE_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeDisabilityWithdrawalTaskErrorAction = createAction(
    REMOVE_DISABILITY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryDisabilityWithdrawalTaskAction = createAction(
    QUERY_DISABILITY_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryDisabilityWithdrawalTaskSuccessAction = createAction(
    QUERY_DISABILITY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryDisabilityWithdrawalTaskErrorAction = createAction(
    QUERY_DISABILITY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newDisabilityWithdrawalTaskAction = createAction(
    NEW_DISABILITY_WITHDRAWAL_TASK);

export const reloadDisabilityWithdrawalPageAction = createAction(
    RELOAD_DISABILITY_WITHDRAWAL_PAGE);

export const loadDisabilityWithdrawalAction = createAction(
    LOAD_DISABILITY_WITHDRAWAL,
    props<DisabilityWithdrawal>());

export const resetDisabilityWithdrawalAction = createAction(
    RESET_DISABILITY_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<DisabilityWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<DisabilityWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<DisabilityWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<DisabilityWithdrawal>());

export const findWithdrawalDocumentChecklistsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS,
    props<{ checklists: WithdrawalDocumentChecklist[] }>());

export const findWithdrawalDocumentChecklistsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR,
    props<ApplicationError>());


// budget

export const findTodayWithdrawalBudgetAction = createAction(
    FIND_TODAY_WITHDRAWAL_BUDGET);

export const findTodayWithdrawalBudgetSuccessAction = createAction(
    FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS,
    props<WithdrawalBudget>());

export const findTodayWithdrawalBudgetErrorAction = createAction(
    FIND_TODAY_WITHDRAWAL_BUDGET_ERROR,
    props<ApplicationError>());
