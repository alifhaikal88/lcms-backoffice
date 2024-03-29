import {createAction, props} from '@ngrx/store';
import {
    VoluntaryWithdrawal,
    VoluntaryWithdrawalRecordSummary,
    VoluntaryWithdrawalRecordSummaryResult,
    VoluntaryWithdrawalResult,
    VoluntaryWithdrawalTaskSummary,
    VoluntaryWithdrawalTaskSummaryResult
} from '@app/shared/models/voluntary-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {VoluntaryWithdrawalTaskStarter} from "@app/shared/models/voluntary-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_VOLUNTARY_WITHDRAWALS = '[VoluntaryWithdrawal] Find Assigned VoluntaryWithdrawals';
export const FIND_ASSIGNED_VOLUNTARY_WITHDRAWALS_SUCCESS = '[VoluntaryWithdrawal] Find Assigned VoluntaryWithdrawals Success';
export const FIND_ASSIGNED_VOLUNTARY_WITHDRAWALS_ERROR = '[VoluntaryWithdrawal] Find Assigned VoluntaryWithdrawals Error';
export const FIND_POOLED_VOLUNTARY_WITHDRAWALS = '[VoluntaryWithdrawal] Find Pooled VoluntaryWithdrawals';
export const FIND_POOLED_VOLUNTARY_WITHDRAWALS_SUCCESS = '[VoluntaryWithdrawal] Find Pooled VoluntaryWithdrawals Success';
export const FIND_POOLED_VOLUNTARY_WITHDRAWALS_ERROR = '[VoluntaryWithdrawal] Find Pooled VoluntaryWithdrawals Error';

export const FIND_RECORD_VOLUNTARY_WITHDRAWALS = '[VoluntaryWithdrawal] Find Archived VoluntaryWithdrawals';
export const FIND_RECORD_VOLUNTARY_WITHDRAWALS_SUCCESS = '[VoluntaryWithdrawal] Find Archived VoluntaryWithdrawals Success';
export const FIND_RECORD_VOLUNTARY_WITHDRAWALS_ERROR = '[VoluntaryWithdrawal] Find Archived VoluntaryWithdrawals Error';
export const FIND_ARCHIVED_VOLUNTARY_WITHDRAWALS = '[VoluntaryWithdrawal] Find Archived VoluntaryWithdrawals';
export const FIND_ARCHIVED_VOLUNTARY_WITHDRAWALS_SUCCESS = '[VoluntaryWithdrawal] Find Archived VoluntaryWithdrawals Success';
export const FIND_ARCHIVED_VOLUNTARY_WITHDRAWALS_ERROR = '[VoluntaryWithdrawal] Find Archived VoluntaryWithdrawals Error';

export const COUNT_ASSIGNED_VOLUNTARY_WITHDRAWAL = '[VoluntaryWithdrawal] Count Assigned VoluntaryWithdrawals';
export const COUNT_ASSIGNED_VOLUNTARY_WITHDRAWAL_SUCCESS = '[VoluntaryWithdrawal] Count Assigned VoluntaryWithdrawals Success';
export const COUNT_ASSIGNED_VOLUNTARY_WITHDRAWAL_ERROR = '[VoluntaryWithdrawal] Count Assigned VoluntaryWithdrawals Error';
export const COUNT_POOLED_VOLUNTARY_WITHDRAWAL = '[VoluntaryWithdrawal] Count Pooled VoluntaryWithdrawals';
export const COUNT_POOLED_VOLUNTARY_WITHDRAWAL_SUCCESS = '[VoluntaryWithdrawal] Count Pooled VoluntaryWithdrawals Success';
export const COUNT_POOLED_VOLUNTARY_WITHDRAWAL_ERROR = '[VoluntaryWithdrawal] Count Pooled VoluntaryWithdrawals Error';

export const FIND_VOLUNTARY_WITHDRAWAL_TASK_BY_TASK_ID = '[VoluntaryWithdrawal] Find VoluntaryWithdrawal Task By Task Id';
export const FIND_VOLUNTARY_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[VoluntaryWithdrawal] Find VoluntaryWithdrawal Task By Task Id Success';
export const FIND_VOLUNTARY_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[VoluntaryWithdrawal] Find VoluntaryWithdrawal Task By Task Id Error';
export const FIND_VOLUNTARY_WITHDRAWAL_RECORD_BY_RECORD_ID = '[VoluntaryWithdrawal] Find VoluntaryWithdrawal Record By Record Id';
export const FIND_VOLUNTARY_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[VoluntaryWithdrawal] Find VoluntaryWithdrawal Record By Record Id Success';
export const FIND_VOLUNTARY_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[VoluntaryWithdrawal] Find VoluntaryWithdrawal Record By Record Id Error';
export const START_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Start VoluntaryWithdrawal Task';
export const START_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Start VoluntaryWithdrawal Task Success';
export const START_VOLUNTARY_WITHDRAWAL_TASK_ERROR = '[VoluntaryWithdrawal] Start VoluntaryWithdrawal Task Error';
export const CLAIM_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Claim VoluntaryWithdrawal Task';
export const CLAIM_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Claim VoluntaryWithdrawal Task Success';
export const RELEASE_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Release VoluntaryWithdrawal Task';
export const RELEASE_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Release VoluntaryWithdrawal Task Success';
export const COMPLETE_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Complete VoluntaryWithdrawal Task';
export const COMPLETE_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Complete VoluntaryWithdrawal Task Success';
export const COMPLETE_VOLUNTARY_WITHDRAWAL_TASK_ERROR = '[VoluntaryWithdrawal] Complete VoluntaryWithdrawal Task Error';
export const CANCEL_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Cancel VoluntaryWithdrawal Task';
export const CANCEL_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Cancel VoluntaryWithdrawal Task Success';
export const CANCEL_VOLUNTARY_WITHDRAWAL_TASK_ERROR = '[VoluntaryWithdrawal] Cancel VoluntaryWithdrawal Task Error';
export const REMOVE_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Remove VoluntaryWithdrawal Task';
export const REMOVE_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Remove VoluntaryWithdrawal Task Success';
export const REMOVE_VOLUNTARY_WITHDRAWAL_TASK_ERROR = '[VoluntaryWithdrawal] Remove VoluntaryWithdrawal Task Error';

export const FIND_PAGED_VOLUNTARY_WITHDRAWALS = '[VoluntaryWithdrawal] Find Paged VoluntaryWithdrawals';
export const FIND_PAGED_VOLUNTARY_WITHDRAWALS_SUCCESS = '[VoluntaryWithdrawal] Find Paged VoluntaryWithdrawals Success';
export const FIND_PAGED_VOLUNTARY_WITHDRAWALS_ERROR = '[VoluntaryWithdrawal] Find Paged VoluntaryWithdrawals Error';
export const FIND_VOLUNTARY_WITHDRAWAL_BY_REFERENCE_NO = '[VoluntaryWithdrawal] Find Assigned VoluntaryWithdrawal By Reference No';
export const FIND_VOLUNTARY_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[VoluntaryWithdrawal] Find Assigned VoluntaryWithdrawal By Reference No Success';
export const FIND_VOLUNTARY_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[VoluntaryWithdrawal] Find Assigned VoluntaryWithdrawal By Reference No Error';
export const UPDATE_VOLUNTARY_WITHDRAWAL = '[VoluntaryWithdrawal] Update VoluntaryWithdrawal';
export const UPDATE_VOLUNTARY_WITHDRAWAL_SUCCESS = '[VoluntaryWithdrawal] Update VoluntaryWithdrawal Success';
export const UPDATE_VOLUNTARY_WITHDRAWAL_ERROR = '[VoluntaryWithdrawal] Update VoluntaryWithdrawal Error';

export const QUERY_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] Query VoluntaryWithdrawal task';
export const QUERY_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS = '[VoluntaryWithdrawal] Query VoluntaryWithdrawal task success';
export const QUERY_VOLUNTARY_WITHDRAWAL_TASK_ERROR = '[VoluntaryWithdrawal] Query VoluntaryWithdrawal task error';
export const NEW_VOLUNTARY_WITHDRAWAL_TASK = '[VoluntaryWithdrawal] New VoluntaryWithdrawal';
export const RELOAD_VOLUNTARY_WITHDRAWAL_PAGE = '[VoluntaryWithdrawal] Reload VoluntaryWithdrawal page';
export const LOAD_VOLUNTARY_WITHDRAWAL = '[VoluntaryWithdrawal] Load VoluntaryWithdrawal';
export const RESET_VOLUNTARY_WITHDRAWAL = '[VoluntaryWithdrawal] Reset VoluntaryWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[VoluntaryWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[VoluntaryWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[VoluntaryWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[VoluntaryWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[VoluntaryWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[VoluntaryWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[VoluntaryWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[VoluntaryWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[VoluntaryWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[VoluntaryWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[VoluntaryWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[VoluntaryWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[VoluntaryWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[VoluntaryWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[VoluntaryWithdrawal] Find Withdrawal Budget By Id Error';

export const findVoluntaryWithdrawalByReferenceNoAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findVoluntaryWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<VoluntaryWithdrawal>());

export const findVoluntaryWithdrawalByReferenceNoErrorAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordVoluntaryWithdrawalsAction = createAction(
    FIND_RECORD_VOLUNTARY_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordVoluntaryWithdrawalsSuccessAction = createAction(
    FIND_RECORD_VOLUNTARY_WITHDRAWALS_SUCCESS,
    props<VoluntaryWithdrawalRecordSummaryResult>());

export const findRecordVoluntaryWithdrawalsErrorAction = createAction(
    FIND_RECORD_VOLUNTARY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedVoluntaryWithdrawalsAction = createAction(
    FIND_ASSIGNED_VOLUNTARY_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedVoluntaryWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_VOLUNTARY_WITHDRAWALS_SUCCESS,
    props<VoluntaryWithdrawalTaskSummaryResult>());

export const findAssignedVoluntaryWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_VOLUNTARY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledVoluntaryWithdrawalsAction = createAction(
    FIND_POOLED_VOLUNTARY_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledVoluntaryWithdrawalsSuccessAction = createAction(
    FIND_POOLED_VOLUNTARY_WITHDRAWALS_SUCCESS,
    props<VoluntaryWithdrawalTaskSummaryResult>());

export const findPooledVoluntaryWithdrawalsErrorAction = createAction(
    FIND_POOLED_VOLUNTARY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedVoluntaryWithdrawalsAction = createAction(
    FIND_ARCHIVED_VOLUNTARY_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedVoluntaryWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_VOLUNTARY_WITHDRAWALS_SUCCESS,
    props<VoluntaryWithdrawalRecordSummaryResult>());

export const findArchivedVoluntaryWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_VOLUNTARY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedVoluntaryWithdrawalAction = createAction(
    COUNT_ASSIGNED_VOLUNTARY_WITHDRAWAL);

export const countAssignedVoluntaryWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_VOLUNTARY_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedVoluntaryWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_VOLUNTARY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledVoluntaryWithdrawalAction = createAction(
    COUNT_POOLED_VOLUNTARY_WITHDRAWAL);

export const countPooledVoluntaryWithdrawalSuccessAction = createAction(
    COUNT_POOLED_VOLUNTARY_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledVoluntaryWithdrawalErrorAction = createAction(
    COUNT_POOLED_VOLUNTARY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedVoluntaryWithdrawalsAction = createAction(
    FIND_PAGED_VOLUNTARY_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedVoluntaryWithdrawalsSuccessAction = createAction(
    FIND_PAGED_VOLUNTARY_WITHDRAWALS_SUCCESS,
    props<VoluntaryWithdrawalResult>());

export const findPagedVoluntaryWithdrawalsErrorAction = createAction(
    FIND_PAGED_VOLUNTARY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findVoluntaryWithdrawalTaskByTaskIdAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findVoluntaryWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<VoluntaryWithdrawalTaskSummary>());

export const findVoluntaryWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findVoluntaryWithdrawalRecordByRecordIdAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findVoluntaryWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<VoluntaryWithdrawalRecordSummary>());

export const findVoluntaryWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_VOLUNTARY_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimVoluntaryWithdrawalTaskAction = createAction(
    CLAIM_VOLUNTARY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimVoluntaryWithdrawalTaskSuccessAction = createAction(
    CLAIM_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseVoluntaryWithdrawalTaskAction = createAction(
    RELEASE_VOLUNTARY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseVoluntaryWithdrawalTaskSuccessAction = createAction(
    RELEASE_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeVoluntaryWithdrawalTaskAction = createAction(
    COMPLETE_VOLUNTARY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeVoluntaryWithdrawalTaskSuccessAction = createAction(
    COMPLETE_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelVoluntaryWithdrawalTaskAction = createAction(
    CANCEL_VOLUNTARY_WITHDRAWAL_TASK,
    props<VoluntaryWithdrawalTaskSummary>());

export const cancelVoluntaryWithdrawalTaskSuccessAction = createAction(
    CANCEL_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelVoluntaryWithdrawalTaskErrorAction = createAction(
    CANCEL_VOLUNTARY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startVoluntaryWithdrawalTaskAction = createAction(
    START_VOLUNTARY_WITHDRAWAL_TASK,
    props<VoluntaryWithdrawalTaskStarter>());

export const startVoluntaryWithdrawalTaskSuccessAction = createAction(
    START_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startVoluntaryWithdrawalTaskErrorAction = createAction(
    START_VOLUNTARY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateVoluntaryWithdrawalAction = createAction(
    UPDATE_VOLUNTARY_WITHDRAWAL,
    props<VoluntaryWithdrawal>());

export const updateVoluntaryWithdrawalSuccessAction = createAction(
    UPDATE_VOLUNTARY_WITHDRAWAL_SUCCESS,
    props<VoluntaryWithdrawal>());

export const updateVoluntaryWithdrawalErrorAction = createAction(
    UPDATE_VOLUNTARY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeVoluntaryWithdrawalTaskAction = createAction(
    REMOVE_VOLUNTARY_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeVoluntaryWithdrawalTaskSuccessAction = createAction(
    REMOVE_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeVoluntaryWithdrawalTaskErrorAction = createAction(
    REMOVE_VOLUNTARY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryVoluntaryWithdrawalTaskAction = createAction(
    QUERY_VOLUNTARY_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryVoluntaryWithdrawalTaskSuccessAction = createAction(
    QUERY_VOLUNTARY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryVoluntaryWithdrawalTaskErrorAction = createAction(
    QUERY_VOLUNTARY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newVoluntaryWithdrawalTaskAction = createAction(
    NEW_VOLUNTARY_WITHDRAWAL_TASK);

export const reloadVoluntaryWithdrawalPageAction = createAction(
    RELOAD_VOLUNTARY_WITHDRAWAL_PAGE);

export const loadVoluntaryWithdrawalAction = createAction(
    LOAD_VOLUNTARY_WITHDRAWAL,
    props<VoluntaryWithdrawal>());

export const resetVoluntaryWithdrawalAction = createAction(
    RESET_VOLUNTARY_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<VoluntaryWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<VoluntaryWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<VoluntaryWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<VoluntaryWithdrawal>());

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
