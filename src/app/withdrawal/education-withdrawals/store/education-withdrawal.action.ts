import {createAction, props} from '@ngrx/store';
import {
    EducationWithdrawal,
    EducationWithdrawalRecordSummary,
    EducationWithdrawalRecordSummaryResult,
    EducationWithdrawalResult,
    EducationWithdrawalTaskSummary,
    EducationWithdrawalTaskSummaryResult
} from '@app/shared/models/education-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {EducationWithdrawalTaskStarter} from "@app/shared/models/education-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_EDUCATION_WITHDRAWALS = '[EducationWithdrawal] Find Assigned EducationWithdrawals';
export const FIND_ASSIGNED_EDUCATION_WITHDRAWALS_SUCCESS = '[EducationWithdrawal] Find Assigned EducationWithdrawals Success';
export const FIND_ASSIGNED_EDUCATION_WITHDRAWALS_ERROR = '[EducationWithdrawal] Find Assigned EducationWithdrawals Error';
export const FIND_POOLED_EDUCATION_WITHDRAWALS = '[EducationWithdrawal] Find Pooled EducationWithdrawals';
export const FIND_POOLED_EDUCATION_WITHDRAWALS_SUCCESS = '[EducationWithdrawal] Find Pooled EducationWithdrawals Success';
export const FIND_POOLED_EDUCATION_WITHDRAWALS_ERROR = '[EducationWithdrawal] Find Pooled EducationWithdrawals Error';

export const FIND_RECORD_EDUCATION_WITHDRAWALS = '[EducationWithdrawal] Find Archived EducationWithdrawals';
export const FIND_RECORD_EDUCATION_WITHDRAWALS_SUCCESS = '[EducationWithdrawal] Find Archived EducationWithdrawals Success';
export const FIND_RECORD_EDUCATION_WITHDRAWALS_ERROR = '[EducationWithdrawal] Find Archived EducationWithdrawals Error';
export const FIND_ARCHIVED_EDUCATION_WITHDRAWALS = '[EducationWithdrawal] Find Archived EducationWithdrawals';
export const FIND_ARCHIVED_EDUCATION_WITHDRAWALS_SUCCESS = '[EducationWithdrawal] Find Archived EducationWithdrawals Success';
export const FIND_ARCHIVED_EDUCATION_WITHDRAWALS_ERROR = '[EducationWithdrawal] Find Archived EducationWithdrawals Error';

export const COUNT_ASSIGNED_EDUCATION_WITHDRAWAL = '[EducationWithdrawal] Count Assigned EducationWithdrawals';
export const COUNT_ASSIGNED_EDUCATION_WITHDRAWAL_SUCCESS = '[EducationWithdrawal] Count Assigned EducationWithdrawals Success';
export const COUNT_ASSIGNED_EDUCATION_WITHDRAWAL_ERROR = '[EducationWithdrawal] Count Assigned EducationWithdrawals Error';
export const COUNT_POOLED_EDUCATION_WITHDRAWAL = '[EducationWithdrawal] Count Pooled EducationWithdrawals';
export const COUNT_POOLED_EDUCATION_WITHDRAWAL_SUCCESS = '[EducationWithdrawal] Count Pooled EducationWithdrawals Success';
export const COUNT_POOLED_EDUCATION_WITHDRAWAL_ERROR = '[EducationWithdrawal] Count Pooled EducationWithdrawals Error';

export const FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID = '[EducationWithdrawal] Find EducationWithdrawal Task By Task Id';
export const FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[EducationWithdrawal] Find EducationWithdrawal Task By Task Id Success';
export const FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[EducationWithdrawal] Find EducationWithdrawal Task By Task Id Error';
export const FIND_EDUCATION_WITHDRAWAL_RECORD_BY_RECORD_ID = '[EducationWithdrawal] Find EducationWithdrawal Record By Record Id';
export const FIND_EDUCATION_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[EducationWithdrawal] Find EducationWithdrawal Record By Record Id Success';
export const FIND_EDUCATION_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[EducationWithdrawal] Find EducationWithdrawal Record By Record Id Error';
export const START_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Start EducationWithdrawal Task';
export const START_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Start EducationWithdrawal Task Success';
export const START_EDUCATION_WITHDRAWAL_TASK_ERROR = '[EducationWithdrawal] Start EducationWithdrawal Task Error';
export const CLAIM_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Claim EducationWithdrawal Task';
export const CLAIM_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Claim EducationWithdrawal Task Success';
export const RELEASE_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Release EducationWithdrawal Task';
export const RELEASE_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Release EducationWithdrawal Task Success';
export const COMPLETE_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Complete EducationWithdrawal Task';
export const COMPLETE_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Complete EducationWithdrawal Task Success';
export const COMPLETE_EDUCATION_WITHDRAWAL_TASK_ERROR = '[EducationWithdrawal] Complete EducationWithdrawal Task Error';
export const CANCEL_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Cancel EducationWithdrawal Task';
export const CANCEL_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Cancel EducationWithdrawal Task Success';
export const CANCEL_EDUCATION_WITHDRAWAL_TASK_ERROR = '[EducationWithdrawal] Cancel EducationWithdrawal Task Error';
export const REMOVE_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Remove EducationWithdrawal Task';
export const REMOVE_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Remove EducationWithdrawal Task Success';
export const REMOVE_EDUCATION_WITHDRAWAL_TASK_ERROR = '[EducationWithdrawal] Remove EducationWithdrawal Task Error';

export const FIND_PAGED_EDUCATION_WITHDRAWALS = '[EducationWithdrawal] Find Paged EducationWithdrawals';
export const FIND_PAGED_EDUCATION_WITHDRAWALS_SUCCESS = '[EducationWithdrawal] Find Paged EducationWithdrawals Success';
export const FIND_PAGED_EDUCATION_WITHDRAWALS_ERROR = '[EducationWithdrawal] Find Paged EducationWithdrawals Error';
export const FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO = '[EducationWithdrawal] Find Assigned EducationWithdrawal By Reference No';
export const FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[EducationWithdrawal] Find Assigned EducationWithdrawal By Reference No Success';
export const FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[EducationWithdrawal] Find Assigned EducationWithdrawal By Reference No Error';
export const UPDATE_EDUCATION_WITHDRAWAL = '[EducationWithdrawal] Update EducationWithdrawal';
export const UPDATE_EDUCATION_WITHDRAWAL_SUCCESS = '[EducationWithdrawal] Update EducationWithdrawal Success';
export const UPDATE_EDUCATION_WITHDRAWAL_ERROR = '[EducationWithdrawal] Update EducationWithdrawal Error';

export const QUERY_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] Query EducationWithdrawal task';
export const QUERY_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[EducationWithdrawal] Query EducationWithdrawal task success';
export const QUERY_EDUCATION_WITHDRAWAL_TASK_ERROR = '[EducationWithdrawal] Query EducationWithdrawal task error';
export const NEW_EDUCATION_WITHDRAWAL_TASK = '[EducationWithdrawal] New EducationWithdrawal';
export const RELOAD_EDUCATION_WITHDRAWAL_PAGE = '[EducationWithdrawal] Reload EducationWithdrawal page';
export const LOAD_EDUCATION_WITHDRAWAL = '[EducationWithdrawal] Load EducationWithdrawal';
export const RESET_EDUCATION_WITHDRAWAL = '[EducationWithdrawal] Reset EducationWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[EducationWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[EducationWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[EducationWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[EducationWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[EducationWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[EducationWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[EducationWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[EducationWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[EducationWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[EducationWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[EducationWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[EducationWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[EducationWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[EducationWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[EducationWithdrawal] Find Withdrawal Budget By Id Error';

export const findEducationWithdrawalByReferenceNoAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findEducationWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<EducationWithdrawal>());

export const findEducationWithdrawalByReferenceNoErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordEducationWithdrawalsAction = createAction(
    FIND_RECORD_EDUCATION_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordEducationWithdrawalsSuccessAction = createAction(
    FIND_RECORD_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalRecordSummaryResult>());

export const findRecordEducationWithdrawalsErrorAction = createAction(
    FIND_RECORD_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedEducationWithdrawalsAction = createAction(
    FIND_ASSIGNED_EDUCATION_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedEducationWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalTaskSummaryResult>());

export const findAssignedEducationWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledEducationWithdrawalsAction = createAction(
    FIND_POOLED_EDUCATION_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledEducationWithdrawalsSuccessAction = createAction(
    FIND_POOLED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalTaskSummaryResult>());

export const findPooledEducationWithdrawalsErrorAction = createAction(
    FIND_POOLED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedEducationWithdrawalsAction = createAction(
    FIND_ARCHIVED_EDUCATION_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedEducationWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalRecordSummaryResult>());

export const findArchivedEducationWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedEducationWithdrawalAction = createAction(
    COUNT_ASSIGNED_EDUCATION_WITHDRAWAL);

export const countAssignedEducationWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_EDUCATION_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedEducationWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_EDUCATION_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledEducationWithdrawalAction = createAction(
    COUNT_POOLED_EDUCATION_WITHDRAWAL);

export const countPooledEducationWithdrawalSuccessAction = createAction(
    COUNT_POOLED_EDUCATION_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledEducationWithdrawalErrorAction = createAction(
    COUNT_POOLED_EDUCATION_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedEducationWithdrawalsAction = createAction(
    FIND_PAGED_EDUCATION_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedEducationWithdrawalsSuccessAction = createAction(
    FIND_PAGED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalResult>());

export const findPagedEducationWithdrawalsErrorAction = createAction(
    FIND_PAGED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findEducationWithdrawalTaskByTaskIdAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findEducationWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<EducationWithdrawalTaskSummary>());

export const findEducationWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findEducationWithdrawalRecordByRecordIdAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findEducationWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<EducationWithdrawalRecordSummary>());

export const findEducationWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimEducationWithdrawalTaskAction = createAction(
    CLAIM_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimEducationWithdrawalTaskSuccessAction = createAction(
    CLAIM_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseEducationWithdrawalTaskAction = createAction(
    RELEASE_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseEducationWithdrawalTaskSuccessAction = createAction(
    RELEASE_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeEducationWithdrawalTaskAction = createAction(
    COMPLETE_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeEducationWithdrawalTaskSuccessAction = createAction(
    COMPLETE_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelEducationWithdrawalTaskAction = createAction(
    CANCEL_EDUCATION_WITHDRAWAL_TASK,
    props<EducationWithdrawalTaskSummary>());

export const cancelEducationWithdrawalTaskSuccessAction = createAction(
    CANCEL_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelEducationWithdrawalTaskErrorAction = createAction(
    CANCEL_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startEducationWithdrawalTaskAction = createAction(
    START_EDUCATION_WITHDRAWAL_TASK,
    props<EducationWithdrawalTaskStarter>());

export const startEducationWithdrawalTaskSuccessAction = createAction(
    START_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startEducationWithdrawalTaskErrorAction = createAction(
    START_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateEducationWithdrawalAction = createAction(
    UPDATE_EDUCATION_WITHDRAWAL,
    props<EducationWithdrawal>());

export const updateEducationWithdrawalSuccessAction = createAction(
    UPDATE_EDUCATION_WITHDRAWAL_SUCCESS,
    props<EducationWithdrawal>());

export const updateEducationWithdrawalErrorAction = createAction(
    UPDATE_EDUCATION_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeEducationWithdrawalTaskAction = createAction(
    REMOVE_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeEducationWithdrawalTaskSuccessAction = createAction(
    REMOVE_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeEducationWithdrawalTaskErrorAction = createAction(
    REMOVE_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryEducationWithdrawalTaskAction = createAction(
    QUERY_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryEducationWithdrawalTaskSuccessAction = createAction(
    QUERY_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryEducationWithdrawalTaskErrorAction = createAction(
    QUERY_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newEducationWithdrawalTaskAction = createAction(
    NEW_EDUCATION_WITHDRAWAL_TASK);

export const reloadEducationWithdrawalPageAction = createAction(
    RELOAD_EDUCATION_WITHDRAWAL_PAGE);

export const loadEducationWithdrawalAction = createAction(
    LOAD_EDUCATION_WITHDRAWAL,
    props<EducationWithdrawal>());

export const resetEducationWithdrawalAction = createAction(
    RESET_EDUCATION_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<EducationWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<EducationWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<EducationWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<EducationWithdrawal>());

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
