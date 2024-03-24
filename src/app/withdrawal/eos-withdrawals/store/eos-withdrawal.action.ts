import {createAction, props} from '@ngrx/store';
import {
    EosWithdrawal,
    EosWithdrawalRecordSummary,
    EosWithdrawalRecordSummaryResult,
    EosWithdrawalResult,
    EosWithdrawalTaskSummary,
    EosWithdrawalTaskSummaryResult
} from '@app/shared/models/eos-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {EosWithdrawalTaskStarter} from "@app/shared/models/eos-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_EOS_WITHDRAWALS = '[EosWithdrawal] Find Assigned EosWithdrawals';
export const FIND_ASSIGNED_EOS_WITHDRAWALS_SUCCESS = '[EosWithdrawal] Find Assigned EosWithdrawals Success';
export const FIND_ASSIGNED_EOS_WITHDRAWALS_ERROR = '[EosWithdrawal] Find Assigned EosWithdrawals Error';
export const FIND_POOLED_EOS_WITHDRAWALS = '[EosWithdrawal] Find Pooled EosWithdrawals';
export const FIND_POOLED_EOS_WITHDRAWALS_SUCCESS = '[EosWithdrawal] Find Pooled EosWithdrawals Success';
export const FIND_POOLED_EOS_WITHDRAWALS_ERROR = '[EosWithdrawal] Find Pooled EosWithdrawals Error';

export const FIND_RECORD_EOS_WITHDRAWALS = '[EosWithdrawal] Find Archived EosWithdrawals';
export const FIND_RECORD_EOS_WITHDRAWALS_SUCCESS = '[EosWithdrawal] Find Archived EosWithdrawals Success';
export const FIND_RECORD_EOS_WITHDRAWALS_ERROR = '[EosWithdrawal] Find Archived EosWithdrawals Error';
export const FIND_ARCHIVED_EOS_WITHDRAWALS = '[EosWithdrawal] Find Archived EosWithdrawals';
export const FIND_ARCHIVED_EOS_WITHDRAWALS_SUCCESS = '[EosWithdrawal] Find Archived EosWithdrawals Success';
export const FIND_ARCHIVED_EOS_WITHDRAWALS_ERROR = '[EosWithdrawal] Find Archived EosWithdrawals Error';

export const COUNT_ASSIGNED_EOS_WITHDRAWAL = '[EosWithdrawal] Count Assigned EosWithdrawals';
export const COUNT_ASSIGNED_EOS_WITHDRAWAL_SUCCESS = '[EosWithdrawal] Count Assigned EosWithdrawals Success';
export const COUNT_ASSIGNED_EOS_WITHDRAWAL_ERROR = '[EosWithdrawal] Count Assigned EosWithdrawals Error';
export const COUNT_POOLED_EOS_WITHDRAWAL = '[EosWithdrawal] Count Pooled EosWithdrawals';
export const COUNT_POOLED_EOS_WITHDRAWAL_SUCCESS = '[EosWithdrawal] Count Pooled EosWithdrawals Success';
export const COUNT_POOLED_EOS_WITHDRAWAL_ERROR = '[EosWithdrawal] Count Pooled EosWithdrawals Error';

export const FIND_EOS_WITHDRAWAL_TASK_BY_TASK_ID = '[EosWithdrawal] Find EosWithdrawal Task By Task Id';
export const FIND_EOS_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[EosWithdrawal] Find EosWithdrawal Task By Task Id Success';
export const FIND_EOS_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[EosWithdrawal] Find EosWithdrawal Task By Task Id Error';
export const FIND_EOS_WITHDRAWAL_RECORD_BY_RECORD_ID = '[EosWithdrawal] Find EosWithdrawal Record By Record Id';
export const FIND_EOS_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[EosWithdrawal] Find EosWithdrawal Record By Record Id Success';
export const FIND_EOS_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[EosWithdrawal] Find EosWithdrawal Record By Record Id Error';
export const START_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Start EosWithdrawal Task';
export const START_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Start EosWithdrawal Task Success';
export const START_EOS_WITHDRAWAL_TASK_ERROR = '[EosWithdrawal] Start EosWithdrawal Task Error';
export const CLAIM_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Claim EosWithdrawal Task';
export const CLAIM_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Claim EosWithdrawal Task Success';
export const RELEASE_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Release EosWithdrawal Task';
export const RELEASE_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Release EosWithdrawal Task Success';
export const COMPLETE_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Complete EosWithdrawal Task';
export const COMPLETE_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Complete EosWithdrawal Task Success';
export const COMPLETE_EOS_WITHDRAWAL_TASK_ERROR = '[EosWithdrawal] Complete EosWithdrawal Task Error';
export const CANCEL_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Cancel EosWithdrawal Task';
export const CANCEL_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Cancel EosWithdrawal Task Success';
export const CANCEL_EOS_WITHDRAWAL_TASK_ERROR = '[EosWithdrawal] Cancel EosWithdrawal Task Error';
export const REMOVE_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Remove EosWithdrawal Task';
export const REMOVE_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Remove EosWithdrawal Task Success';
export const REMOVE_EOS_WITHDRAWAL_TASK_ERROR = '[EosWithdrawal] Remove EosWithdrawal Task Error';

export const FIND_PAGED_EOS_WITHDRAWALS = '[EosWithdrawal] Find Paged EosWithdrawals';
export const FIND_PAGED_EOS_WITHDRAWALS_SUCCESS = '[EosWithdrawal] Find Paged EosWithdrawals Success';
export const FIND_PAGED_EOS_WITHDRAWALS_ERROR = '[EosWithdrawal] Find Paged EosWithdrawals Error';
export const FIND_EOS_WITHDRAWAL_BY_REFERENCE_NO = '[EosWithdrawal] Find Assigned EosWithdrawal By Reference No';
export const FIND_EOS_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[EosWithdrawal] Find Assigned EosWithdrawal By Reference No Success';
export const FIND_EOS_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[EosWithdrawal] Find Assigned EosWithdrawal By Reference No Error';
export const UPDATE_EOS_WITHDRAWAL = '[EosWithdrawal] Update EosWithdrawal';
export const UPDATE_EOS_WITHDRAWAL_SUCCESS = '[EosWithdrawal] Update EosWithdrawal Success';
export const UPDATE_EOS_WITHDRAWAL_ERROR = '[EosWithdrawal] Update EosWithdrawal Error';

export const QUERY_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] Query EosWithdrawal task';
export const QUERY_EOS_WITHDRAWAL_TASK_SUCCESS = '[EosWithdrawal] Query EosWithdrawal task success';
export const QUERY_EOS_WITHDRAWAL_TASK_ERROR = '[EosWithdrawal] Query EosWithdrawal task error';
export const NEW_EOS_WITHDRAWAL_TASK = '[EosWithdrawal] New EosWithdrawal';
export const RELOAD_EOS_WITHDRAWAL_PAGE = '[EosWithdrawal] Reload EosWithdrawal page';
export const LOAD_EOS_WITHDRAWAL = '[EosWithdrawal] Load EosWithdrawal';
export const RESET_EOS_WITHDRAWAL = '[EosWithdrawal] Reset EosWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[EosWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[EosWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[EosWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[EosWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[EosWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[EosWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[EosWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[EosWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[EosWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[EosWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[EosWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[EosWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[EosWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[EosWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[EosWithdrawal] Find Withdrawal Budget By Id Error';

export const findEosWithdrawalByReferenceNoAction = createAction(
    FIND_EOS_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findEosWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_EOS_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<EosWithdrawal>());

export const findEosWithdrawalByReferenceNoErrorAction = createAction(
    FIND_EOS_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordEosWithdrawalsAction = createAction(
    FIND_RECORD_EOS_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordEosWithdrawalsSuccessAction = createAction(
    FIND_RECORD_EOS_WITHDRAWALS_SUCCESS,
    props<EosWithdrawalRecordSummaryResult>());

export const findRecordEosWithdrawalsErrorAction = createAction(
    FIND_RECORD_EOS_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedEosWithdrawalsAction = createAction(
    FIND_ASSIGNED_EOS_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedEosWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_EOS_WITHDRAWALS_SUCCESS,
    props<EosWithdrawalTaskSummaryResult>());

export const findAssignedEosWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_EOS_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledEosWithdrawalsAction = createAction(
    FIND_POOLED_EOS_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledEosWithdrawalsSuccessAction = createAction(
    FIND_POOLED_EOS_WITHDRAWALS_SUCCESS,
    props<EosWithdrawalTaskSummaryResult>());

export const findPooledEosWithdrawalsErrorAction = createAction(
    FIND_POOLED_EOS_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedEosWithdrawalsAction = createAction(
    FIND_ARCHIVED_EOS_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedEosWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_EOS_WITHDRAWALS_SUCCESS,
    props<EosWithdrawalRecordSummaryResult>());

export const findArchivedEosWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_EOS_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedEosWithdrawalAction = createAction(
    COUNT_ASSIGNED_EOS_WITHDRAWAL);

export const countAssignedEosWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_EOS_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedEosWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_EOS_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledEosWithdrawalAction = createAction(
    COUNT_POOLED_EOS_WITHDRAWAL);

export const countPooledEosWithdrawalSuccessAction = createAction(
    COUNT_POOLED_EOS_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledEosWithdrawalErrorAction = createAction(
    COUNT_POOLED_EOS_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedEosWithdrawalsAction = createAction(
    FIND_PAGED_EOS_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedEosWithdrawalsSuccessAction = createAction(
    FIND_PAGED_EOS_WITHDRAWALS_SUCCESS,
    props<EosWithdrawalResult>());

export const findPagedEosWithdrawalsErrorAction = createAction(
    FIND_PAGED_EOS_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findEosWithdrawalTaskByTaskIdAction = createAction(
    FIND_EOS_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findEosWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_EOS_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<EosWithdrawalTaskSummary>());

export const findEosWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_EOS_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findEosWithdrawalRecordByRecordIdAction = createAction(
    FIND_EOS_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findEosWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_EOS_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<EosWithdrawalRecordSummary>());

export const findEosWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_EOS_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimEosWithdrawalTaskAction = createAction(
    CLAIM_EOS_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimEosWithdrawalTaskSuccessAction = createAction(
    CLAIM_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseEosWithdrawalTaskAction = createAction(
    RELEASE_EOS_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseEosWithdrawalTaskSuccessAction = createAction(
    RELEASE_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeEosWithdrawalTaskAction = createAction(
    COMPLETE_EOS_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeEosWithdrawalTaskSuccessAction = createAction(
    COMPLETE_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelEosWithdrawalTaskAction = createAction(
    CANCEL_EOS_WITHDRAWAL_TASK,
    props<EosWithdrawalTaskSummary>());

export const cancelEosWithdrawalTaskSuccessAction = createAction(
    CANCEL_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelEosWithdrawalTaskErrorAction = createAction(
    CANCEL_EOS_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startEosWithdrawalTaskAction = createAction(
    START_EOS_WITHDRAWAL_TASK,
    props<EosWithdrawalTaskStarter>());

export const startEosWithdrawalTaskSuccessAction = createAction(
    START_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startEosWithdrawalTaskErrorAction = createAction(
    START_EOS_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateEosWithdrawalAction = createAction(
    UPDATE_EOS_WITHDRAWAL,
    props<EosWithdrawal>());

export const updateEosWithdrawalSuccessAction = createAction(
    UPDATE_EOS_WITHDRAWAL_SUCCESS,
    props<EosWithdrawal>());

export const updateEosWithdrawalErrorAction = createAction(
    UPDATE_EOS_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeEosWithdrawalTaskAction = createAction(
    REMOVE_EOS_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeEosWithdrawalTaskSuccessAction = createAction(
    REMOVE_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeEosWithdrawalTaskErrorAction = createAction(
    REMOVE_EOS_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryEosWithdrawalTaskAction = createAction(
    QUERY_EOS_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryEosWithdrawalTaskSuccessAction = createAction(
    QUERY_EOS_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryEosWithdrawalTaskErrorAction = createAction(
    QUERY_EOS_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newEosWithdrawalTaskAction = createAction(
    NEW_EOS_WITHDRAWAL_TASK);

export const reloadEosWithdrawalPageAction = createAction(
    RELOAD_EOS_WITHDRAWAL_PAGE);

export const loadEosWithdrawalAction = createAction(
    LOAD_EOS_WITHDRAWAL,
    props<EosWithdrawal>());

export const resetEosWithdrawalAction = createAction(
    RESET_EOS_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<EosWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<EosWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<EosWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<EosWithdrawal>());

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
