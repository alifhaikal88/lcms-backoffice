import {createAction, props} from '@ngrx/store';
import {
    DormantWithdrawal,
    DormantWithdrawalRecordSummary,
    DormantWithdrawalRecordSummaryResult,
    DormantWithdrawalResult,
    DormantWithdrawalTaskSummary,
    DormantWithdrawalTaskSummaryResult
} from '@app/shared/models/dormant-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DormantWithdrawalTaskStarter} from "@app/shared/models/dormant-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_DORMANT_WITHDRAWALS = '[DormantWithdrawal] Find Assigned DormantWithdrawals';
export const FIND_ASSIGNED_DORMANT_WITHDRAWALS_SUCCESS = '[DormantWithdrawal] Find Assigned DormantWithdrawals Success';
export const FIND_ASSIGNED_DORMANT_WITHDRAWALS_ERROR = '[DormantWithdrawal] Find Assigned DormantWithdrawals Error';
export const FIND_POOLED_DORMANT_WITHDRAWALS = '[DormantWithdrawal] Find Pooled DormantWithdrawals';
export const FIND_POOLED_DORMANT_WITHDRAWALS_SUCCESS = '[DormantWithdrawal] Find Pooled DormantWithdrawals Success';
export const FIND_POOLED_DORMANT_WITHDRAWALS_ERROR = '[DormantWithdrawal] Find Pooled DormantWithdrawals Error';

export const FIND_RECORD_DORMANT_WITHDRAWALS = '[DormantWithdrawal] Find Archived DormantWithdrawals';
export const FIND_RECORD_DORMANT_WITHDRAWALS_SUCCESS = '[DormantWithdrawal] Find Archived DormantWithdrawals Success';
export const FIND_RECORD_DORMANT_WITHDRAWALS_ERROR = '[DormantWithdrawal] Find Archived DormantWithdrawals Error';
export const FIND_ARCHIVED_DORMANT_WITHDRAWALS = '[DormantWithdrawal] Find Archived DormantWithdrawals';
export const FIND_ARCHIVED_DORMANT_WITHDRAWALS_SUCCESS = '[DormantWithdrawal] Find Archived DormantWithdrawals Success';
export const FIND_ARCHIVED_DORMANT_WITHDRAWALS_ERROR = '[DormantWithdrawal] Find Archived DormantWithdrawals Error';

export const COUNT_ASSIGNED_DORMANT_WITHDRAWAL = '[DormantWithdrawal] Count Assigned DormantWithdrawals';
export const COUNT_ASSIGNED_DORMANT_WITHDRAWAL_SUCCESS = '[DormantWithdrawal] Count Assigned DormantWithdrawals Success';
export const COUNT_ASSIGNED_DORMANT_WITHDRAWAL_ERROR = '[DormantWithdrawal] Count Assigned DormantWithdrawals Error';
export const COUNT_POOLED_DORMANT_WITHDRAWAL = '[DormantWithdrawal] Count Pooled DormantWithdrawals';
export const COUNT_POOLED_DORMANT_WITHDRAWAL_SUCCESS = '[DormantWithdrawal] Count Pooled DormantWithdrawals Success';
export const COUNT_POOLED_DORMANT_WITHDRAWAL_ERROR = '[DormantWithdrawal] Count Pooled DormantWithdrawals Error';

export const FIND_DORMANT_WITHDRAWAL_TASK_BY_TASK_ID = '[DormantWithdrawal] Find DormantWithdrawal Task By Task Id';
export const FIND_DORMANT_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[DormantWithdrawal] Find DormantWithdrawal Task By Task Id Success';
export const FIND_DORMANT_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[DormantWithdrawal] Find DormantWithdrawal Task By Task Id Error';
export const FIND_DORMANT_WITHDRAWAL_RECORD_BY_RECORD_ID = '[DormantWithdrawal] Find DormantWithdrawal Record By Record Id';
export const FIND_DORMANT_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[DormantWithdrawal] Find DormantWithdrawal Record By Record Id Success';
export const FIND_DORMANT_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[DormantWithdrawal] Find DormantWithdrawal Record By Record Id Error';
export const START_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Start DormantWithdrawal Task';
export const START_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Start DormantWithdrawal Task Success';
export const START_DORMANT_WITHDRAWAL_TASK_ERROR = '[DormantWithdrawal] Start DormantWithdrawal Task Error';
export const CLAIM_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Claim DormantWithdrawal Task';
export const CLAIM_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Claim DormantWithdrawal Task Success';
export const RELEASE_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Release DormantWithdrawal Task';
export const RELEASE_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Release DormantWithdrawal Task Success';
export const COMPLETE_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Complete DormantWithdrawal Task';
export const COMPLETE_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Complete DormantWithdrawal Task Success';
export const COMPLETE_DORMANT_WITHDRAWAL_TASK_ERROR = '[DormantWithdrawal] Complete DormantWithdrawal Task Error';
export const CANCEL_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Cancel DormantWithdrawal Task';
export const CANCEL_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Cancel DormantWithdrawal Task Success';
export const CANCEL_DORMANT_WITHDRAWAL_TASK_ERROR = '[DormantWithdrawal] Cancel DormantWithdrawal Task Error';
export const REMOVE_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Remove DormantWithdrawal Task';
export const REMOVE_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Remove DormantWithdrawal Task Success';
export const REMOVE_DORMANT_WITHDRAWAL_TASK_ERROR = '[DormantWithdrawal] Remove DormantWithdrawal Task Error';

export const FIND_PAGED_DORMANT_WITHDRAWALS = '[DormantWithdrawal] Find Paged DormantWithdrawals';
export const FIND_PAGED_DORMANT_WITHDRAWALS_SUCCESS = '[DormantWithdrawal] Find Paged DormantWithdrawals Success';
export const FIND_PAGED_DORMANT_WITHDRAWALS_ERROR = '[DormantWithdrawal] Find Paged DormantWithdrawals Error';
export const FIND_DORMANT_WITHDRAWAL_BY_REFERENCE_NO = '[DormantWithdrawal] Find Assigned DormantWithdrawal By Reference No';
export const FIND_DORMANT_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[DormantWithdrawal] Find Assigned DormantWithdrawal By Reference No Success';
export const FIND_DORMANT_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[DormantWithdrawal] Find Assigned DormantWithdrawal By Reference No Error';
export const UPDATE_DORMANT_WITHDRAWAL = '[DormantWithdrawal] Update DormantWithdrawal';
export const UPDATE_DORMANT_WITHDRAWAL_SUCCESS = '[DormantWithdrawal] Update DormantWithdrawal Success';
export const UPDATE_DORMANT_WITHDRAWAL_ERROR = '[DormantWithdrawal] Update DormantWithdrawal Error';

export const QUERY_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] Query DormantWithdrawal task';
export const QUERY_DORMANT_WITHDRAWAL_TASK_SUCCESS = '[DormantWithdrawal] Query DormantWithdrawal task success';
export const QUERY_DORMANT_WITHDRAWAL_TASK_ERROR = '[DormantWithdrawal] Query DormantWithdrawal task error';
export const NEW_DORMANT_WITHDRAWAL_TASK = '[DormantWithdrawal] New DormantWithdrawal';
export const RELOAD_DORMANT_WITHDRAWAL_PAGE = '[DormantWithdrawal] Reload DormantWithdrawal page';
export const LOAD_DORMANT_WITHDRAWAL = '[DormantWithdrawal] Load DormantWithdrawal';
export const RESET_DORMANT_WITHDRAWAL = '[DormantWithdrawal] Reset DormantWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[DormantWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[DormantWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[DormantWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[DormantWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[DormantWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[DormantWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[DormantWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[DormantWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[DormantWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[DormantWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[DormantWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[DormantWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[DormantWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[DormantWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[DormantWithdrawal] Find Withdrawal Budget By Id Error';

export const findDormantWithdrawalByReferenceNoAction = createAction(
    FIND_DORMANT_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findDormantWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_DORMANT_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<DormantWithdrawal>());

export const findDormantWithdrawalByReferenceNoErrorAction = createAction(
    FIND_DORMANT_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordDormantWithdrawalsAction = createAction(
    FIND_RECORD_DORMANT_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordDormantWithdrawalsSuccessAction = createAction(
    FIND_RECORD_DORMANT_WITHDRAWALS_SUCCESS,
    props<DormantWithdrawalRecordSummaryResult>());

export const findRecordDormantWithdrawalsErrorAction = createAction(
    FIND_RECORD_DORMANT_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedDormantWithdrawalsAction = createAction(
    FIND_ASSIGNED_DORMANT_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedDormantWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_DORMANT_WITHDRAWALS_SUCCESS,
    props<DormantWithdrawalTaskSummaryResult>());

export const findAssignedDormantWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_DORMANT_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledDormantWithdrawalsAction = createAction(
    FIND_POOLED_DORMANT_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledDormantWithdrawalsSuccessAction = createAction(
    FIND_POOLED_DORMANT_WITHDRAWALS_SUCCESS,
    props<DormantWithdrawalTaskSummaryResult>());

export const findPooledDormantWithdrawalsErrorAction = createAction(
    FIND_POOLED_DORMANT_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedDormantWithdrawalsAction = createAction(
    FIND_ARCHIVED_DORMANT_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedDormantWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_DORMANT_WITHDRAWALS_SUCCESS,
    props<DormantWithdrawalRecordSummaryResult>());

export const findArchivedDormantWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_DORMANT_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedDormantWithdrawalAction = createAction(
    COUNT_ASSIGNED_DORMANT_WITHDRAWAL);

export const countAssignedDormantWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_DORMANT_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedDormantWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_DORMANT_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledDormantWithdrawalAction = createAction(
    COUNT_POOLED_DORMANT_WITHDRAWAL);

export const countPooledDormantWithdrawalSuccessAction = createAction(
    COUNT_POOLED_DORMANT_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledDormantWithdrawalErrorAction = createAction(
    COUNT_POOLED_DORMANT_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedDormantWithdrawalsAction = createAction(
    FIND_PAGED_DORMANT_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedDormantWithdrawalsSuccessAction = createAction(
    FIND_PAGED_DORMANT_WITHDRAWALS_SUCCESS,
    props<DormantWithdrawalResult>());

export const findPagedDormantWithdrawalsErrorAction = createAction(
    FIND_PAGED_DORMANT_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findDormantWithdrawalTaskByTaskIdAction = createAction(
    FIND_DORMANT_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findDormantWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_DORMANT_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<DormantWithdrawalTaskSummary>());

export const findDormantWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_DORMANT_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findDormantWithdrawalRecordByRecordIdAction = createAction(
    FIND_DORMANT_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findDormantWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_DORMANT_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<DormantWithdrawalRecordSummary>());

export const findDormantWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_DORMANT_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimDormantWithdrawalTaskAction = createAction(
    CLAIM_DORMANT_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimDormantWithdrawalTaskSuccessAction = createAction(
    CLAIM_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseDormantWithdrawalTaskAction = createAction(
    RELEASE_DORMANT_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseDormantWithdrawalTaskSuccessAction = createAction(
    RELEASE_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeDormantWithdrawalTaskAction = createAction(
    COMPLETE_DORMANT_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeDormantWithdrawalTaskSuccessAction = createAction(
    COMPLETE_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDormantWithdrawalTaskAction = createAction(
    CANCEL_DORMANT_WITHDRAWAL_TASK,
    props<DormantWithdrawalTaskSummary>());

export const cancelDormantWithdrawalTaskSuccessAction = createAction(
    CANCEL_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDormantWithdrawalTaskErrorAction = createAction(
    CANCEL_DORMANT_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startDormantWithdrawalTaskAction = createAction(
    START_DORMANT_WITHDRAWAL_TASK,
    props<DormantWithdrawalTaskStarter>());

export const startDormantWithdrawalTaskSuccessAction = createAction(
    START_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startDormantWithdrawalTaskErrorAction = createAction(
    START_DORMANT_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateDormantWithdrawalAction = createAction(
    UPDATE_DORMANT_WITHDRAWAL,
    props<DormantWithdrawal>());

export const updateDormantWithdrawalSuccessAction = createAction(
    UPDATE_DORMANT_WITHDRAWAL_SUCCESS,
    props<DormantWithdrawal>());

export const updateDormantWithdrawalErrorAction = createAction(
    UPDATE_DORMANT_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeDormantWithdrawalTaskAction = createAction(
    REMOVE_DORMANT_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeDormantWithdrawalTaskSuccessAction = createAction(
    REMOVE_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeDormantWithdrawalTaskErrorAction = createAction(
    REMOVE_DORMANT_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryDormantWithdrawalTaskAction = createAction(
    QUERY_DORMANT_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryDormantWithdrawalTaskSuccessAction = createAction(
    QUERY_DORMANT_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryDormantWithdrawalTaskErrorAction = createAction(
    QUERY_DORMANT_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newDormantWithdrawalTaskAction = createAction(
    NEW_DORMANT_WITHDRAWAL_TASK);

export const reloadDormantWithdrawalPageAction = createAction(
    RELOAD_DORMANT_WITHDRAWAL_PAGE);

export const loadDormantWithdrawalAction = createAction(
    LOAD_DORMANT_WITHDRAWAL,
    props<DormantWithdrawal>());

export const resetDormantWithdrawalAction = createAction(
    RESET_DORMANT_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<DormantWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<DormantWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<DormantWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<DormantWithdrawal>());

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
