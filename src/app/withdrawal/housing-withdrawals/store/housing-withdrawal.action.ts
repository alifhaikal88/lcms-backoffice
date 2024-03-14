import {createAction, props} from '@ngrx/store';
import {
    HousingWithdrawal,
    HousingWithdrawalRecordSummary,
    HousingWithdrawalRecordSummaryResult,
    HousingWithdrawalResult,
    HousingWithdrawalTaskSummary,
    HousingWithdrawalTaskSummaryResult
} from '@app/shared/models/housing-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {HousingWithdrawalTaskStarter} from "@app/shared/models/housing-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_HOUSING_WITHDRAWALS = '[HousingWithdrawal] Find Assigned HousingWithdrawals';
export const FIND_ASSIGNED_HOUSING_WITHDRAWALS_SUCCESS = '[HousingWithdrawal] Find Assigned HousingWithdrawals Success';
export const FIND_ASSIGNED_HOUSING_WITHDRAWALS_ERROR = '[HousingWithdrawal] Find Assigned HousingWithdrawals Error';
export const FIND_POOLED_HOUSING_WITHDRAWALS = '[HousingWithdrawal] Find Pooled HousingWithdrawals';
export const FIND_POOLED_HOUSING_WITHDRAWALS_SUCCESS = '[HousingWithdrawal] Find Pooled HousingWithdrawals Success';
export const FIND_POOLED_HOUSING_WITHDRAWALS_ERROR = '[HousingWithdrawal] Find Pooled HousingWithdrawals Error';

export const FIND_RECORD_HOUSING_WITHDRAWALS = '[HousingWithdrawal] Find Archived HousingWithdrawals';
export const FIND_RECORD_HOUSING_WITHDRAWALS_SUCCESS = '[HousingWithdrawal] Find Archived HousingWithdrawals Success';
export const FIND_RECORD_HOUSING_WITHDRAWALS_ERROR = '[HousingWithdrawal] Find Archived HousingWithdrawals Error';
export const FIND_ARCHIVED_HOUSING_WITHDRAWALS = '[HousingWithdrawal] Find Archived HousingWithdrawals';
export const FIND_ARCHIVED_HOUSING_WITHDRAWALS_SUCCESS = '[HousingWithdrawal] Find Archived HousingWithdrawals Success';
export const FIND_ARCHIVED_HOUSING_WITHDRAWALS_ERROR = '[HousingWithdrawal] Find Archived HousingWithdrawals Error';

export const COUNT_ASSIGNED_HOUSING_WITHDRAWAL = '[HousingWithdrawal] Count Assigned HousingWithdrawals';
export const COUNT_ASSIGNED_HOUSING_WITHDRAWAL_SUCCESS = '[HousingWithdrawal] Count Assigned HousingWithdrawals Success';
export const COUNT_ASSIGNED_HOUSING_WITHDRAWAL_ERROR = '[HousingWithdrawal] Count Assigned HousingWithdrawals Error';
export const COUNT_POOLED_HOUSING_WITHDRAWAL = '[HousingWithdrawal] Count Pooled HousingWithdrawals';
export const COUNT_POOLED_HOUSING_WITHDRAWAL_SUCCESS = '[HousingWithdrawal] Count Pooled HousingWithdrawals Success';
export const COUNT_POOLED_HOUSING_WITHDRAWAL_ERROR = '[HousingWithdrawal] Count Pooled HousingWithdrawals Error';

export const FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID = '[HousingWithdrawal] Find HousingWithdrawal Task By Task Id';
export const FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[HousingWithdrawal] Find HousingWithdrawal Task By Task Id Success';
export const FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[HousingWithdrawal] Find HousingWithdrawal Task By Task Id Error';
export const FIND_HOUSING_WITHDRAWAL_RECORD_BY_RECORD_ID = '[HousingWithdrawal] Find HousingWithdrawal Record By Record Id';
export const FIND_HOUSING_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[HousingWithdrawal] Find HousingWithdrawal Record By Record Id Success';
export const FIND_HOUSING_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[HousingWithdrawal] Find HousingWithdrawal Record By Record Id Error';
export const START_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Start HousingWithdrawal Task';
export const START_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Start HousingWithdrawal Task Success';
export const START_HOUSING_WITHDRAWAL_TASK_ERROR = '[HousingWithdrawal] Start HousingWithdrawal Task Error';
export const CLAIM_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Claim HousingWithdrawal Task';
export const CLAIM_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Claim HousingWithdrawal Task Success';
export const RELEASE_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Release HousingWithdrawal Task';
export const RELEASE_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Release HousingWithdrawal Task Success';
export const COMPLETE_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Complete HousingWithdrawal Task';
export const COMPLETE_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Complete HousingWithdrawal Task Success';
export const COMPLETE_HOUSING_WITHDRAWAL_TASK_ERROR = '[HousingWithdrawal] Complete HousingWithdrawal Task Error';
export const CANCEL_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Cancel HousingWithdrawal Task';
export const CANCEL_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Cancel HousingWithdrawal Task Success';
export const CANCEL_HOUSING_WITHDRAWAL_TASK_ERROR = '[HousingWithdrawal] Cancel HousingWithdrawal Task Error';
export const REMOVE_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Remove HousingWithdrawal Task';
export const REMOVE_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Remove HousingWithdrawal Task Success';
export const REMOVE_HOUSING_WITHDRAWAL_TASK_ERROR = '[HousingWithdrawal] Remove HousingWithdrawal Task Error';

export const FIND_PAGED_HOUSING_WITHDRAWALS = '[HousingWithdrawal] Find Paged HousingWithdrawals';
export const FIND_PAGED_HOUSING_WITHDRAWALS_SUCCESS = '[HousingWithdrawal] Find Paged HousingWithdrawals Success';
export const FIND_PAGED_HOUSING_WITHDRAWALS_ERROR = '[HousingWithdrawal] Find Paged HousingWithdrawals Error';
export const FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO = '[HousingWithdrawal] Find Assigned HousingWithdrawal By Reference No';
export const FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[HousingWithdrawal] Find Assigned HousingWithdrawal By Reference No Success';
export const FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[HousingWithdrawal] Find Assigned HousingWithdrawal By Reference No Error';
export const UPDATE_HOUSING_WITHDRAWAL = '[HousingWithdrawal] Update HousingWithdrawal';
export const UPDATE_HOUSING_WITHDRAWAL_SUCCESS = '[HousingWithdrawal] Update HousingWithdrawal Success';
export const UPDATE_HOUSING_WITHDRAWAL_ERROR = '[HousingWithdrawal] Update HousingWithdrawal Error';

export const QUERY_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] Query HousingWithdrawal task';
export const QUERY_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[HousingWithdrawal] Query HousingWithdrawal task success';
export const QUERY_HOUSING_WITHDRAWAL_TASK_ERROR = '[HousingWithdrawal] Query HousingWithdrawal task error';
export const NEW_HOUSING_WITHDRAWAL_TASK = '[HousingWithdrawal] New HousingWithdrawal';
export const RELOAD_HOUSING_WITHDRAWAL_PAGE = '[HousingWithdrawal] Reload HousingWithdrawal page';
export const LOAD_HOUSING_WITHDRAWAL = '[HousingWithdrawal] Load HousingWithdrawal';
export const RESET_HOUSING_WITHDRAWAL = '[HousingWithdrawal] Reset HousingWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[HousingWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[HousingWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[HousingWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[HousingWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[HousingWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[HousingWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[HousingWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[HousingWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[HousingWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[HousingWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[HousingWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[HousingWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[HousingWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[HousingWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[HousingWithdrawal] Find Withdrawal Budget By Id Error';

export const findHousingWithdrawalByReferenceNoAction = createAction(
    FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findHousingWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<HousingWithdrawal>());

export const findHousingWithdrawalByReferenceNoErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordHousingWithdrawalsAction = createAction(
    FIND_RECORD_HOUSING_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordHousingWithdrawalsSuccessAction = createAction(
    FIND_RECORD_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalRecordSummaryResult>());

export const findRecordHousingWithdrawalsErrorAction = createAction(
    FIND_RECORD_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedHousingWithdrawalsAction = createAction(
    FIND_ASSIGNED_HOUSING_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedHousingWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalTaskSummaryResult>());

export const findAssignedHousingWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledHousingWithdrawalsAction = createAction(
    FIND_POOLED_HOUSING_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledHousingWithdrawalsSuccessAction = createAction(
    FIND_POOLED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalTaskSummaryResult>());

export const findPooledHousingWithdrawalsErrorAction = createAction(
    FIND_POOLED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedHousingWithdrawalsAction = createAction(
    FIND_ARCHIVED_HOUSING_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedHousingWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalRecordSummaryResult>());

export const findArchivedHousingWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedHousingWithdrawalAction = createAction(
    COUNT_ASSIGNED_HOUSING_WITHDRAWAL);

export const countAssignedHousingWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_HOUSING_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedHousingWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_HOUSING_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledHousingWithdrawalAction = createAction(
    COUNT_POOLED_HOUSING_WITHDRAWAL);

export const countPooledHousingWithdrawalSuccessAction = createAction(
    COUNT_POOLED_HOUSING_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledHousingWithdrawalErrorAction = createAction(
    COUNT_POOLED_HOUSING_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedHousingWithdrawalsAction = createAction(
    FIND_PAGED_HOUSING_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedHousingWithdrawalsSuccessAction = createAction(
    FIND_PAGED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalResult>());

export const findPagedHousingWithdrawalsErrorAction = createAction(
    FIND_PAGED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findHousingWithdrawalTaskByTaskIdAction = createAction(
    FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findHousingWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<HousingWithdrawalTaskSummary>());

export const findHousingWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findHousingWithdrawalRecordByRecordIdAction = createAction(
    FIND_HOUSING_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findHousingWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<HousingWithdrawalRecordSummary>());

export const findHousingWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimHousingWithdrawalTaskAction = createAction(
    CLAIM_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimHousingWithdrawalTaskSuccessAction = createAction(
    CLAIM_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseHousingWithdrawalTaskAction = createAction(
    RELEASE_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseHousingWithdrawalTaskSuccessAction = createAction(
    RELEASE_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeHousingWithdrawalTaskAction = createAction(
    COMPLETE_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeHousingWithdrawalTaskSuccessAction = createAction(
    COMPLETE_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelHousingWithdrawalTaskAction = createAction(
    CANCEL_HOUSING_WITHDRAWAL_TASK,
    props<HousingWithdrawalTaskSummary>());

export const cancelHousingWithdrawalTaskSuccessAction = createAction(
    CANCEL_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelHousingWithdrawalTaskErrorAction = createAction(
    CANCEL_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startHousingWithdrawalTaskAction = createAction(
    START_HOUSING_WITHDRAWAL_TASK,
    props<HousingWithdrawalTaskStarter>());

export const startHousingWithdrawalTaskSuccessAction = createAction(
    START_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startHousingWithdrawalTaskErrorAction = createAction(
    START_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateHousingWithdrawalAction = createAction(
    UPDATE_HOUSING_WITHDRAWAL,
    props<HousingWithdrawal>());

export const updateHousingWithdrawalSuccessAction = createAction(
    UPDATE_HOUSING_WITHDRAWAL_SUCCESS,
    props<HousingWithdrawal>());

export const updateHousingWithdrawalErrorAction = createAction(
    UPDATE_HOUSING_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeHousingWithdrawalTaskAction = createAction(
    REMOVE_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeHousingWithdrawalTaskSuccessAction = createAction(
    REMOVE_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeHousingWithdrawalTaskErrorAction = createAction(
    REMOVE_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryHousingWithdrawalTaskAction = createAction(
    QUERY_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryHousingWithdrawalTaskSuccessAction = createAction(
    QUERY_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryHousingWithdrawalTaskErrorAction = createAction(
    QUERY_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newHousingWithdrawalTaskAction = createAction(
    NEW_HOUSING_WITHDRAWAL_TASK);

export const reloadHousingWithdrawalPageAction = createAction(
    RELOAD_HOUSING_WITHDRAWAL_PAGE);

export const loadHousingWithdrawalAction = createAction(
    LOAD_HOUSING_WITHDRAWAL,
    props<HousingWithdrawal>());

export const resetHousingWithdrawalAction = createAction(
    RESET_HOUSING_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<HousingWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<HousingWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<HousingWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<HousingWithdrawal>());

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
