import {createAction, props} from '@ngrx/store';
import {
    HajjWithdrawal,
    HajjWithdrawalRecordSummary,
    HajjWithdrawalRecordSummaryResult,
    HajjWithdrawalResult,
    HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult
} from '@app/shared/models/hajj-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {HajjWithdrawalTaskStarter} from "@app/shared/models/hajj-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_HAJJ_WITHDRAWALS = '[HajjWithdrawal] Find Assigned HajjWithdrawals';
export const FIND_ASSIGNED_HAJJ_WITHDRAWALS_SUCCESS = '[HajjWithdrawal] Find Assigned HajjWithdrawals Success';
export const FIND_ASSIGNED_HAJJ_WITHDRAWALS_ERROR = '[HajjWithdrawal] Find Assigned HajjWithdrawals Error';
export const FIND_POOLED_HAJJ_WITHDRAWALS = '[HajjWithdrawal] Find Pooled HajjWithdrawals';
export const FIND_POOLED_HAJJ_WITHDRAWALS_SUCCESS = '[HajjWithdrawal] Find Pooled HajjWithdrawals Success';
export const FIND_POOLED_HAJJ_WITHDRAWALS_ERROR = '[HajjWithdrawal] Find Pooled HajjWithdrawals Error';

export const FIND_RECORD_HAJJ_WITHDRAWALS = '[HajjWithdrawal] Find Archived HajjWithdrawals';
export const FIND_RECORD_HAJJ_WITHDRAWALS_SUCCESS = '[HajjWithdrawal] Find Archived HajjWithdrawals Success';
export const FIND_RECORD_HAJJ_WITHDRAWALS_ERROR = '[HajjWithdrawal] Find Archived HajjWithdrawals Error';
export const FIND_ARCHIVED_HAJJ_WITHDRAWALS = '[HajjWithdrawal] Find Archived HajjWithdrawals';
export const FIND_ARCHIVED_HAJJ_WITHDRAWALS_SUCCESS = '[HajjWithdrawal] Find Archived HajjWithdrawals Success';
export const FIND_ARCHIVED_HAJJ_WITHDRAWALS_ERROR = '[HajjWithdrawal] Find Archived HajjWithdrawals Error';

export const COUNT_ASSIGNED_HAJJ_WITHDRAWAL = '[HajjWithdrawal] Count Assigned HajjWithdrawals';
export const COUNT_ASSIGNED_HAJJ_WITHDRAWAL_SUCCESS = '[HajjWithdrawal] Count Assigned HajjWithdrawals Success';
export const COUNT_ASSIGNED_HAJJ_WITHDRAWAL_ERROR = '[HajjWithdrawal] Count Assigned HajjWithdrawals Error';
export const COUNT_POOLED_HAJJ_WITHDRAWAL = '[HajjWithdrawal] Count Pooled HajjWithdrawals';
export const COUNT_POOLED_HAJJ_WITHDRAWAL_SUCCESS = '[HajjWithdrawal] Count Pooled HajjWithdrawals Success';
export const COUNT_POOLED_HAJJ_WITHDRAWAL_ERROR = '[HajjWithdrawal] Count Pooled HajjWithdrawals Error';

export const FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID = '[HajjWithdrawal] Find HajjWithdrawal Task By Task Id';
export const FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[HajjWithdrawal] Find HajjWithdrawal Task By Task Id Success';
export const FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[HajjWithdrawal] Find HajjWithdrawal Task By Task Id Error';
export const FIND_HAJJ_WITHDRAWAL_RECORD_BY_RECORD_ID = '[HajjWithdrawal] Find HajjWithdrawal Record By Record Id';
export const FIND_HAJJ_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[HajjWithdrawal] Find HajjWithdrawal Record By Record Id Success';
export const FIND_HAJJ_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[HajjWithdrawal] Find HajjWithdrawal Record By Record Id Error';
export const START_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Start HajjWithdrawal Task';
export const START_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Start HajjWithdrawal Task Success';
export const START_HAJJ_WITHDRAWAL_TASK_ERROR = '[HajjWithdrawal] Start HajjWithdrawal Task Error';
export const CLAIM_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Claim HajjWithdrawal Task';
export const CLAIM_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Claim HajjWithdrawal Task Success';
export const RELEASE_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Release HajjWithdrawal Task';
export const RELEASE_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Release HajjWithdrawal Task Success';
export const COMPLETE_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Complete HajjWithdrawal Task';
export const COMPLETE_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Complete HajjWithdrawal Task Success';
export const COMPLETE_HAJJ_WITHDRAWAL_TASK_ERROR = '[HajjWithdrawal] Complete HajjWithdrawal Task Error';
export const CANCEL_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Cancel HajjWithdrawal Task';
export const CANCEL_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Cancel HajjWithdrawal Task Success';
export const CANCEL_HAJJ_WITHDRAWAL_TASK_ERROR = '[HajjWithdrawal] Cancel HajjWithdrawal Task Error';
export const REMOVE_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Remove HajjWithdrawal Task';
export const REMOVE_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Remove HajjWithdrawal Task Success';
export const REMOVE_HAJJ_WITHDRAWAL_TASK_ERROR = '[HajjWithdrawal] Remove HajjWithdrawal Task Error';

export const FIND_PAGED_HAJJ_WITHDRAWALS = '[HajjWithdrawal] Find Paged HajjWithdrawals';
export const FIND_PAGED_HAJJ_WITHDRAWALS_SUCCESS = '[HajjWithdrawal] Find Paged HajjWithdrawals Success';
export const FIND_PAGED_HAJJ_WITHDRAWALS_ERROR = '[HajjWithdrawal] Find Paged HajjWithdrawals Error';
export const FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO = '[HajjWithdrawal] Find Assigned HajjWithdrawal By Reference No';
export const FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[HajjWithdrawal] Find Assigned HajjWithdrawal By Reference No Success';
export const FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[HajjWithdrawal] Find Assigned HajjWithdrawal By Reference No Error';
export const UPDATE_HAJJ_WITHDRAWAL = '[HajjWithdrawal] Update HajjWithdrawal';
export const UPDATE_HAJJ_WITHDRAWAL_SUCCESS = '[HajjWithdrawal] Update HajjWithdrawal Success';
export const UPDATE_HAJJ_WITHDRAWAL_ERROR = '[HajjWithdrawal] Update HajjWithdrawal Error';

export const QUERY_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] Query HajjWithdrawal task';
export const QUERY_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[HajjWithdrawal] Query HajjWithdrawal task success';
export const QUERY_HAJJ_WITHDRAWAL_TASK_ERROR = '[HajjWithdrawal] Query HajjWithdrawal task error';
export const NEW_HAJJ_WITHDRAWAL_TASK = '[HajjWithdrawal] New HajjWithdrawal';
export const RELOAD_HAJJ_WITHDRAWAL_PAGE = '[HajjWithdrawal] Reload HajjWithdrawal page';
export const LOAD_HAJJ_WITHDRAWAL = '[HajjWithdrawal] Load HajjWithdrawal';
export const RESET_HAJJ_WITHDRAWAL = '[HajjWithdrawal] Reset HajjWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[HajjWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[HajjWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[HajjWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[HajjWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[HajjWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[HajjWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[HajjWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[HajjWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[HajjWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[HajjWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[HajjWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[HajjWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[HajjWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[HajjWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[HajjWithdrawal] Find Withdrawal Budget By Id Error';

export const findHajjWithdrawalByReferenceNoAction = createAction(
    FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findHajjWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<HajjWithdrawal>());

export const findHajjWithdrawalByReferenceNoErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordHajjWithdrawalsAction = createAction(
    FIND_RECORD_HAJJ_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordHajjWithdrawalsSuccessAction = createAction(
    FIND_RECORD_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalRecordSummaryResult>());

export const findRecordHajjWithdrawalsErrorAction = createAction(
    FIND_RECORD_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedHajjWithdrawalsAction = createAction(
    FIND_ASSIGNED_HAJJ_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedHajjWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalTaskSummaryResult>());

export const findAssignedHajjWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledHajjWithdrawalsAction = createAction(
    FIND_POOLED_HAJJ_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledHajjWithdrawalsSuccessAction = createAction(
    FIND_POOLED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalTaskSummaryResult>());

export const findPooledHajjWithdrawalsErrorAction = createAction(
    FIND_POOLED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedHajjWithdrawalsAction = createAction(
    FIND_ARCHIVED_HAJJ_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedHajjWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalRecordSummaryResult>());

export const findArchivedHajjWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedHajjWithdrawalAction = createAction(
    COUNT_ASSIGNED_HAJJ_WITHDRAWAL);

export const countAssignedHajjWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_HAJJ_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedHajjWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_HAJJ_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledHajjWithdrawalAction = createAction(
    COUNT_POOLED_HAJJ_WITHDRAWAL);

export const countPooledHajjWithdrawalSuccessAction = createAction(
    COUNT_POOLED_HAJJ_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledHajjWithdrawalErrorAction = createAction(
    COUNT_POOLED_HAJJ_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedHajjWithdrawalsAction = createAction(
    FIND_PAGED_HAJJ_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedHajjWithdrawalsSuccessAction = createAction(
    FIND_PAGED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalResult>());

export const findPagedHajjWithdrawalsErrorAction = createAction(
    FIND_PAGED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findHajjWithdrawalTaskByTaskIdAction = createAction(
    FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findHajjWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<HajjWithdrawalTaskSummary>());

export const findHajjWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findHajjWithdrawalRecordByRecordIdAction = createAction(
    FIND_HAJJ_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findHajjWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<HajjWithdrawalRecordSummary>());

export const findHajjWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimHajjWithdrawalTaskAction = createAction(
    CLAIM_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimHajjWithdrawalTaskSuccessAction = createAction(
    CLAIM_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseHajjWithdrawalTaskAction = createAction(
    RELEASE_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseHajjWithdrawalTaskSuccessAction = createAction(
    RELEASE_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeHajjWithdrawalTaskAction = createAction(
    COMPLETE_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeHajjWithdrawalTaskSuccessAction = createAction(
    COMPLETE_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelHajjWithdrawalTaskAction = createAction(
    CANCEL_HAJJ_WITHDRAWAL_TASK,
    props<HajjWithdrawalTaskSummary>());

export const cancelHajjWithdrawalTaskSuccessAction = createAction(
    CANCEL_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelHajjWithdrawalTaskErrorAction = createAction(
    CANCEL_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startHajjWithdrawalTaskAction = createAction(
    START_HAJJ_WITHDRAWAL_TASK,
    props<HajjWithdrawalTaskStarter>());

export const startHajjWithdrawalTaskSuccessAction = createAction(
    START_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startHajjWithdrawalTaskErrorAction = createAction(
    START_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateHajjWithdrawalAction = createAction(
    UPDATE_HAJJ_WITHDRAWAL,
    props<HajjWithdrawal>());

export const updateHajjWithdrawalSuccessAction = createAction(
    UPDATE_HAJJ_WITHDRAWAL_SUCCESS,
    props<HajjWithdrawal>());

export const updateHajjWithdrawalErrorAction = createAction(
    UPDATE_HAJJ_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeHajjWithdrawalTaskAction = createAction(
    REMOVE_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeHajjWithdrawalTaskSuccessAction = createAction(
    REMOVE_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeHajjWithdrawalTaskErrorAction = createAction(
    REMOVE_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryHajjWithdrawalTaskAction = createAction(
    QUERY_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryHajjWithdrawalTaskSuccessAction = createAction(
    QUERY_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryHajjWithdrawalTaskErrorAction = createAction(
    QUERY_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newHajjWithdrawalTaskAction = createAction(
    NEW_HAJJ_WITHDRAWAL_TASK);

export const reloadHajjWithdrawalPageAction = createAction(
    RELOAD_HAJJ_WITHDRAWAL_PAGE);

export const loadHajjWithdrawalAction = createAction(
    LOAD_HAJJ_WITHDRAWAL,
    props<HajjWithdrawal>());

export const resetHajjWithdrawalAction = createAction(
    RESET_HAJJ_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<HajjWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<HajjWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<HajjWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<HajjWithdrawal>());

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
