import {createAction, props} from '@ngrx/store';
import {
    FiftyWithdrawal,
    FiftyWithdrawalRecordSummary,
    FiftyWithdrawalRecordSummaryResult,
    FiftyWithdrawalResult,
    FiftyWithdrawalTaskSummary,
    FiftyWithdrawalTaskSummaryResult
} from '@app/shared/models/fifty-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {FiftyWithdrawalTaskStarter} from "@app/shared/models/fifty-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_FIFTY_WITHDRAWALS = '[FiftyWithdrawal] Find Assigned FiftyWithdrawals';
export const FIND_ASSIGNED_FIFTY_WITHDRAWALS_SUCCESS = '[FiftyWithdrawal] Find Assigned FiftyWithdrawals Success';
export const FIND_ASSIGNED_FIFTY_WITHDRAWALS_ERROR = '[FiftyWithdrawal] Find Assigned FiftyWithdrawals Error';
export const FIND_POOLED_FIFTY_WITHDRAWALS = '[FiftyWithdrawal] Find Pooled FiftyWithdrawals';
export const FIND_POOLED_FIFTY_WITHDRAWALS_SUCCESS = '[FiftyWithdrawal] Find Pooled FiftyWithdrawals Success';
export const FIND_POOLED_FIFTY_WITHDRAWALS_ERROR = '[FiftyWithdrawal] Find Pooled FiftyWithdrawals Error';

export const FIND_RECORD_FIFTY_WITHDRAWALS = '[FiftyWithdrawal] Find Archived FiftyWithdrawals';
export const FIND_RECORD_FIFTY_WITHDRAWALS_SUCCESS = '[FiftyWithdrawal] Find Archived FiftyWithdrawals Success';
export const FIND_RECORD_FIFTY_WITHDRAWALS_ERROR = '[FiftyWithdrawal] Find Archived FiftyWithdrawals Error';
export const FIND_ARCHIVED_FIFTY_WITHDRAWALS = '[FiftyWithdrawal] Find Archived FiftyWithdrawals';
export const FIND_ARCHIVED_FIFTY_WITHDRAWALS_SUCCESS = '[FiftyWithdrawal] Find Archived FiftyWithdrawals Success';
export const FIND_ARCHIVED_FIFTY_WITHDRAWALS_ERROR = '[FiftyWithdrawal] Find Archived FiftyWithdrawals Error';

export const COUNT_ASSIGNED_FIFTY_WITHDRAWAL = '[FiftyWithdrawal] Count Assigned FiftyWithdrawals';
export const COUNT_ASSIGNED_FIFTY_WITHDRAWAL_SUCCESS = '[FiftyWithdrawal] Count Assigned FiftyWithdrawals Success';
export const COUNT_ASSIGNED_FIFTY_WITHDRAWAL_ERROR = '[FiftyWithdrawal] Count Assigned FiftyWithdrawals Error';
export const COUNT_POOLED_FIFTY_WITHDRAWAL = '[FiftyWithdrawal] Count Pooled FiftyWithdrawals';
export const COUNT_POOLED_FIFTY_WITHDRAWAL_SUCCESS = '[FiftyWithdrawal] Count Pooled FiftyWithdrawals Success';
export const COUNT_POOLED_FIFTY_WITHDRAWAL_ERROR = '[FiftyWithdrawal] Count Pooled FiftyWithdrawals Error';

export const FIND_FIFTY_WITHDRAWAL_TASK_BY_TASK_ID = '[FiftyWithdrawal] Find FiftyWithdrawal Task By Task Id';
export const FIND_FIFTY_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[FiftyWithdrawal] Find FiftyWithdrawal Task By Task Id Success';
export const FIND_FIFTY_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[FiftyWithdrawal] Find FiftyWithdrawal Task By Task Id Error';
export const FIND_FIFTY_WITHDRAWAL_RECORD_BY_RECORD_ID = '[FiftyWithdrawal] Find FiftyWithdrawal Record By Record Id';
export const FIND_FIFTY_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[FiftyWithdrawal] Find FiftyWithdrawal Record By Record Id Success';
export const FIND_FIFTY_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[FiftyWithdrawal] Find FiftyWithdrawal Record By Record Id Error';
export const START_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Start FiftyWithdrawal Task';
export const START_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Start FiftyWithdrawal Task Success';
export const START_FIFTY_WITHDRAWAL_TASK_ERROR = '[FiftyWithdrawal] Start FiftyWithdrawal Task Error';
export const CLAIM_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Claim FiftyWithdrawal Task';
export const CLAIM_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Claim FiftyWithdrawal Task Success';
export const RELEASE_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Release FiftyWithdrawal Task';
export const RELEASE_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Release FiftyWithdrawal Task Success';
export const COMPLETE_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Complete FiftyWithdrawal Task';
export const COMPLETE_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Complete FiftyWithdrawal Task Success';
export const COMPLETE_FIFTY_WITHDRAWAL_TASK_ERROR = '[FiftyWithdrawal] Complete FiftyWithdrawal Task Error';
export const CANCEL_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Cancel FiftyWithdrawal Task';
export const CANCEL_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Cancel FiftyWithdrawal Task Success';
export const CANCEL_FIFTY_WITHDRAWAL_TASK_ERROR = '[FiftyWithdrawal] Cancel FiftyWithdrawal Task Error';
export const REMOVE_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Remove FiftyWithdrawal Task';
export const REMOVE_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Remove FiftyWithdrawal Task Success';
export const REMOVE_FIFTY_WITHDRAWAL_TASK_ERROR = '[FiftyWithdrawal] Remove FiftyWithdrawal Task Error';

export const FIND_PAGED_FIFTY_WITHDRAWALS = '[FiftyWithdrawal] Find Paged FiftyWithdrawals';
export const FIND_PAGED_FIFTY_WITHDRAWALS_SUCCESS = '[FiftyWithdrawal] Find Paged FiftyWithdrawals Success';
export const FIND_PAGED_FIFTY_WITHDRAWALS_ERROR = '[FiftyWithdrawal] Find Paged FiftyWithdrawals Error';
export const FIND_FIFTY_WITHDRAWAL_BY_REFERENCE_NO = '[FiftyWithdrawal] Find Assigned FiftyWithdrawal By Reference No';
export const FIND_FIFTY_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[FiftyWithdrawal] Find Assigned FiftyWithdrawal By Reference No Success';
export const FIND_FIFTY_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[FiftyWithdrawal] Find Assigned FiftyWithdrawal By Reference No Error';
export const UPDATE_FIFTY_WITHDRAWAL = '[FiftyWithdrawal] Update FiftyWithdrawal';
export const UPDATE_FIFTY_WITHDRAWAL_SUCCESS = '[FiftyWithdrawal] Update FiftyWithdrawal Success';
export const UPDATE_FIFTY_WITHDRAWAL_ERROR = '[FiftyWithdrawal] Update FiftyWithdrawal Error';

export const QUERY_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] Query FiftyWithdrawal task';
export const QUERY_FIFTY_WITHDRAWAL_TASK_SUCCESS = '[FiftyWithdrawal] Query FiftyWithdrawal task success';
export const QUERY_FIFTY_WITHDRAWAL_TASK_ERROR = '[FiftyWithdrawal] Query FiftyWithdrawal task error';
export const NEW_FIFTY_WITHDRAWAL_TASK = '[FiftyWithdrawal] New FiftyWithdrawal';
export const RELOAD_FIFTY_WITHDRAWAL_PAGE = '[FiftyWithdrawal] Reload FiftyWithdrawal page';
export const LOAD_FIFTY_WITHDRAWAL = '[FiftyWithdrawal] Load FiftyWithdrawal';
export const RESET_FIFTY_WITHDRAWAL = '[FiftyWithdrawal] Reset FiftyWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[FiftyWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[FiftyWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[FiftyWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[FiftyWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[FiftyWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[FiftyWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[FiftyWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[FiftyWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[FiftyWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[FiftyWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[FiftyWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[FiftyWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[FiftyWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[FiftyWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[FiftyWithdrawal] Find Withdrawal Budget By Id Error';

export const findFiftyWithdrawalByReferenceNoAction = createAction(
    FIND_FIFTY_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findFiftyWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_FIFTY_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<FiftyWithdrawal>());

export const findFiftyWithdrawalByReferenceNoErrorAction = createAction(
    FIND_FIFTY_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordFiftyWithdrawalsAction = createAction(
    FIND_RECORD_FIFTY_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordFiftyWithdrawalsSuccessAction = createAction(
    FIND_RECORD_FIFTY_WITHDRAWALS_SUCCESS,
    props<FiftyWithdrawalRecordSummaryResult>());

export const findRecordFiftyWithdrawalsErrorAction = createAction(
    FIND_RECORD_FIFTY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedFiftyWithdrawalsAction = createAction(
    FIND_ASSIGNED_FIFTY_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedFiftyWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_FIFTY_WITHDRAWALS_SUCCESS,
    props<FiftyWithdrawalTaskSummaryResult>());

export const findAssignedFiftyWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_FIFTY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledFiftyWithdrawalsAction = createAction(
    FIND_POOLED_FIFTY_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledFiftyWithdrawalsSuccessAction = createAction(
    FIND_POOLED_FIFTY_WITHDRAWALS_SUCCESS,
    props<FiftyWithdrawalTaskSummaryResult>());

export const findPooledFiftyWithdrawalsErrorAction = createAction(
    FIND_POOLED_FIFTY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedFiftyWithdrawalsAction = createAction(
    FIND_ARCHIVED_FIFTY_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedFiftyWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_FIFTY_WITHDRAWALS_SUCCESS,
    props<FiftyWithdrawalRecordSummaryResult>());

export const findArchivedFiftyWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_FIFTY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedFiftyWithdrawalAction = createAction(
    COUNT_ASSIGNED_FIFTY_WITHDRAWAL);

export const countAssignedFiftyWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_FIFTY_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedFiftyWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_FIFTY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledFiftyWithdrawalAction = createAction(
    COUNT_POOLED_FIFTY_WITHDRAWAL);

export const countPooledFiftyWithdrawalSuccessAction = createAction(
    COUNT_POOLED_FIFTY_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledFiftyWithdrawalErrorAction = createAction(
    COUNT_POOLED_FIFTY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedFiftyWithdrawalsAction = createAction(
    FIND_PAGED_FIFTY_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedFiftyWithdrawalsSuccessAction = createAction(
    FIND_PAGED_FIFTY_WITHDRAWALS_SUCCESS,
    props<FiftyWithdrawalResult>());

export const findPagedFiftyWithdrawalsErrorAction = createAction(
    FIND_PAGED_FIFTY_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findFiftyWithdrawalTaskByTaskIdAction = createAction(
    FIND_FIFTY_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findFiftyWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_FIFTY_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<FiftyWithdrawalTaskSummary>());

export const findFiftyWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_FIFTY_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findFiftyWithdrawalRecordByRecordIdAction = createAction(
    FIND_FIFTY_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findFiftyWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_FIFTY_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<FiftyWithdrawalRecordSummary>());

export const findFiftyWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_FIFTY_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimFiftyWithdrawalTaskAction = createAction(
    CLAIM_FIFTY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimFiftyWithdrawalTaskSuccessAction = createAction(
    CLAIM_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseFiftyWithdrawalTaskAction = createAction(
    RELEASE_FIFTY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseFiftyWithdrawalTaskSuccessAction = createAction(
    RELEASE_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeFiftyWithdrawalTaskAction = createAction(
    COMPLETE_FIFTY_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeFiftyWithdrawalTaskSuccessAction = createAction(
    COMPLETE_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelFiftyWithdrawalTaskAction = createAction(
    CANCEL_FIFTY_WITHDRAWAL_TASK,
    props<FiftyWithdrawalTaskSummary>());

export const cancelFiftyWithdrawalTaskSuccessAction = createAction(
    CANCEL_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelFiftyWithdrawalTaskErrorAction = createAction(
    CANCEL_FIFTY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startFiftyWithdrawalTaskAction = createAction(
    START_FIFTY_WITHDRAWAL_TASK,
    props<FiftyWithdrawalTaskStarter>());

export const startFiftyWithdrawalTaskSuccessAction = createAction(
    START_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startFiftyWithdrawalTaskErrorAction = createAction(
    START_FIFTY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateFiftyWithdrawalAction = createAction(
    UPDATE_FIFTY_WITHDRAWAL,
    props<FiftyWithdrawal>());

export const updateFiftyWithdrawalSuccessAction = createAction(
    UPDATE_FIFTY_WITHDRAWAL_SUCCESS,
    props<FiftyWithdrawal>());

export const updateFiftyWithdrawalErrorAction = createAction(
    UPDATE_FIFTY_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeFiftyWithdrawalTaskAction = createAction(
    REMOVE_FIFTY_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeFiftyWithdrawalTaskSuccessAction = createAction(
    REMOVE_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeFiftyWithdrawalTaskErrorAction = createAction(
    REMOVE_FIFTY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryFiftyWithdrawalTaskAction = createAction(
    QUERY_FIFTY_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryFiftyWithdrawalTaskSuccessAction = createAction(
    QUERY_FIFTY_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryFiftyWithdrawalTaskErrorAction = createAction(
    QUERY_FIFTY_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newFiftyWithdrawalTaskAction = createAction(
    NEW_FIFTY_WITHDRAWAL_TASK);

export const reloadFiftyWithdrawalPageAction = createAction(
    RELOAD_FIFTY_WITHDRAWAL_PAGE);

export const loadFiftyWithdrawalAction = createAction(
    LOAD_FIFTY_WITHDRAWAL,
    props<FiftyWithdrawal>());

export const resetFiftyWithdrawalAction = createAction(
    RESET_FIFTY_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<FiftyWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<FiftyWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<FiftyWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<FiftyWithdrawal>());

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
