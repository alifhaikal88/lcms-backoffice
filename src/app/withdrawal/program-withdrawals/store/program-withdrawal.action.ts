import {createAction, props} from '@ngrx/store';
import {
    ProgramWithdrawal,
    ProgramWithdrawalRecordSummary,
    ProgramWithdrawalRecordSummaryResult,
    ProgramWithdrawalResult,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from '@app/shared/models/program-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

export const FIND_ASSIGNED_PROGRAM_WITHDRAWALS = '[ProgramWithdrawal] Find Assigned ProgramWithdrawals';
export const FIND_ASSIGNED_PROGRAM_WITHDRAWALS_SUCCESS = '[ProgramWithdrawal] Find Assigned ProgramWithdrawals Success';
export const FIND_ASSIGNED_PROGRAM_WITHDRAWALS_ERROR = '[ProgramWithdrawal] Find Assigned ProgramWithdrawals Error';
export const FIND_POOLED_PROGRAM_WITHDRAWALS = '[ProgramWithdrawal] Find Pooled ProgramWithdrawals';
export const FIND_POOLED_PROGRAM_WITHDRAWALS_SUCCESS = '[ProgramWithdrawal] Find Pooled ProgramWithdrawals Success';
export const FIND_POOLED_PROGRAM_WITHDRAWALS_ERROR = '[ProgramWithdrawal] Find Pooled ProgramWithdrawals Error';

export const FIND_RECORD_PROGRAM_WITHDRAWALS = '[ProgramWithdrawal] Find Archived ProgramWithdrawals';
export const FIND_RECORD_PROGRAM_WITHDRAWALS_SUCCESS = '[ProgramWithdrawal] Find Archived ProgramWithdrawals Success';
export const FIND_RECORD_PROGRAM_WITHDRAWALS_ERROR = '[ProgramWithdrawal] Find Archived ProgramWithdrawals Error';
export const FIND_ARCHIVED_PROGRAM_WITHDRAWALS = '[ProgramWithdrawal] Find Archived ProgramWithdrawals';
export const FIND_ARCHIVED_PROGRAM_WITHDRAWALS_SUCCESS = '[ProgramWithdrawal] Find Archived ProgramWithdrawals Success';
export const FIND_ARCHIVED_PROGRAM_WITHDRAWALS_ERROR = '[ProgramWithdrawal] Find Archived ProgramWithdrawals Error';

export const COUNT_ASSIGNED_PROGRAM_WITHDRAWAL = '[ProgramWithdrawal] Count Assigned ProgramWithdrawals';
export const COUNT_ASSIGNED_PROGRAM_WITHDRAWAL_SUCCESS = '[ProgramWithdrawal] Count Assigned ProgramWithdrawals Success';
export const COUNT_ASSIGNED_PROGRAM_WITHDRAWAL_ERROR = '[ProgramWithdrawal] Count Assigned ProgramWithdrawals Error';
export const COUNT_POOLED_PROGRAM_WITHDRAWAL = '[ProgramWithdrawal] Count Pooled ProgramWithdrawals';
export const COUNT_POOLED_PROGRAM_WITHDRAWAL_SUCCESS = '[ProgramWithdrawal] Count Pooled ProgramWithdrawals Success';
export const COUNT_POOLED_PROGRAM_WITHDRAWAL_ERROR = '[ProgramWithdrawal] Count Pooled ProgramWithdrawals Error';

export const FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID = '[ProgramWithdrawal] Find ProgramWithdrawal Task By Task Id';
export const FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[ProgramWithdrawal] Find ProgramWithdrawal Task By Task Id Success';
export const FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[ProgramWithdrawal] Find ProgramWithdrawal Task By Task Id Error';
export const FIND_PROGRAM_WITHDRAWAL_RECORD_BY_RECORD_ID = '[ProgramWithdrawal] Find ProgramWithdrawal Record By Record Id';
export const FIND_PROGRAM_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[ProgramWithdrawal] Find ProgramWithdrawal Record By Record Id Success';
export const FIND_PROGRAM_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[ProgramWithdrawal] Find ProgramWithdrawal Record By Record Id Error';
export const START_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Start ProgramWithdrawal Task';
export const START_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Start ProgramWithdrawal Task Success';
export const START_PROGRAM_WITHDRAWAL_TASK_ERROR = '[ProgramWithdrawal] Start ProgramWithdrawal Task Error';
export const CLAIM_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Claim ProgramWithdrawal Task';
export const CLAIM_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Claim ProgramWithdrawal Task Success';
export const RELEASE_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Release ProgramWithdrawal Task';
export const RELEASE_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Release ProgramWithdrawal Task Success';
export const COMPLETE_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Complete ProgramWithdrawal Task';
export const COMPLETE_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Complete ProgramWithdrawal Task Success';
export const COMPLETE_PROGRAM_WITHDRAWAL_TASK_ERROR = '[ProgramWithdrawal] Complete ProgramWithdrawal Task Error';
export const CANCEL_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Cancel ProgramWithdrawal Task';
export const CANCEL_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Cancel ProgramWithdrawal Task Success';
export const CANCEL_PROGRAM_WITHDRAWAL_TASK_ERROR = '[ProgramWithdrawal] Cancel ProgramWithdrawal Task Error';
export const REMOVE_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Remove ProgramWithdrawal Task';
export const REMOVE_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Remove ProgramWithdrawal Task Success';
export const REMOVE_PROGRAM_WITHDRAWAL_TASK_ERROR = '[ProgramWithdrawal] Remove ProgramWithdrawal Task Error';

export const FIND_PAGED_PROGRAM_WITHDRAWALS = '[ProgramWithdrawal] Find Paged ProgramWithdrawals';
export const FIND_PAGED_PROGRAM_WITHDRAWALS_SUCCESS = '[ProgramWithdrawal] Find Paged ProgramWithdrawals Success';
export const FIND_PAGED_PROGRAM_WITHDRAWALS_ERROR = '[ProgramWithdrawal] Find Paged ProgramWithdrawals Error';
export const FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO = '[ProgramWithdrawal] Find Assigned ProgramWithdrawal By Reference No';
export const FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[ProgramWithdrawal] Find Assigned ProgramWithdrawal By Reference No Success';
export const FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[ProgramWithdrawal] Find Assigned ProgramWithdrawal By Reference No Error';
export const UPDATE_PROGRAM_WITHDRAWAL = '[ProgramWithdrawal] Update ProgramWithdrawal';
export const UPDATE_PROGRAM_WITHDRAWAL_SUCCESS = '[ProgramWithdrawal] Update ProgramWithdrawal Success';
export const UPDATE_PROGRAM_WITHDRAWAL_ERROR = '[ProgramWithdrawal] Update ProgramWithdrawal Error';

export const QUERY_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] Query ProgramWithdrawal task';
export const QUERY_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[ProgramWithdrawal] Query ProgramWithdrawal task success';
export const QUERY_PROGRAM_WITHDRAWAL_TASK_ERROR = '[ProgramWithdrawal] Query ProgramWithdrawal task error';
export const NEW_PROGRAM_WITHDRAWAL_TASK = '[ProgramWithdrawal] New ProgramWithdrawal';
export const RELOAD_PROGRAM_WITHDRAWAL_PAGE = '[ProgramWithdrawal] Reload ProgramWithdrawal page';
export const LOAD_PROGRAM_WITHDRAWAL = '[ProgramWithdrawal] Load ProgramWithdrawal';
export const RESET_PROGRAM_WITHDRAWAL = '[ProgramWithdrawal] Reset ProgramWithdrawal';

// related
// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[ProgramWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[ProgramWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[ProgramWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[ProgramWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[ProgramWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[ProgramWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[ProgramWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[ProgramWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[ProgramWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[ProgramWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[ProgramWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[ProgramWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[ProgramWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[ProgramWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[ProgramWithdrawal] Find Withdrawal Budget By Id Error';

export const findProgramWithdrawalByReferenceNoAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findProgramWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<ProgramWithdrawal>());

export const findProgramWithdrawalByReferenceNoErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordProgramWithdrawalsAction = createAction(
    FIND_RECORD_PROGRAM_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordProgramWithdrawalsSuccessAction = createAction(
    FIND_RECORD_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalRecordSummaryResult>());

export const findRecordProgramWithdrawalsErrorAction = createAction(
    FIND_RECORD_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedProgramWithdrawalsAction = createAction(
    FIND_ASSIGNED_PROGRAM_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedProgramWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalTaskSummaryResult>());

export const findAssignedProgramWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledProgramWithdrawalsAction = createAction(
    FIND_POOLED_PROGRAM_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledProgramWithdrawalsSuccessAction = createAction(
    FIND_POOLED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalTaskSummaryResult>());

export const findPooledProgramWithdrawalsErrorAction = createAction(
    FIND_POOLED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedProgramWithdrawalsAction = createAction(
    FIND_ARCHIVED_PROGRAM_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedProgramWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalRecordSummaryResult>());

export const findArchivedProgramWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedProgramWithdrawalAction = createAction(
    COUNT_ASSIGNED_PROGRAM_WITHDRAWAL);

export const countAssignedProgramWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_PROGRAM_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedProgramWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_PROGRAM_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledProgramWithdrawalAction = createAction(
    COUNT_POOLED_PROGRAM_WITHDRAWAL);

export const countPooledProgramWithdrawalSuccessAction = createAction(
    COUNT_POOLED_PROGRAM_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledProgramWithdrawalErrorAction = createAction(
    COUNT_POOLED_PROGRAM_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedProgramWithdrawalsAction = createAction(
    FIND_PAGED_PROGRAM_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedProgramWithdrawalsSuccessAction = createAction(
    FIND_PAGED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalResult>());

export const findPagedProgramWithdrawalsErrorAction = createAction(
    FIND_PAGED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findProgramWithdrawalTaskByTaskIdAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findProgramWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<ProgramWithdrawalTaskSummary>());

export const findProgramWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findProgramWithdrawalRecordByRecordIdAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findProgramWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<ProgramWithdrawalRecordSummary>());

export const findProgramWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimProgramWithdrawalTaskAction = createAction(
    CLAIM_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimProgramWithdrawalTaskSuccessAction = createAction(
    CLAIM_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseProgramWithdrawalTaskAction = createAction(
    RELEASE_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseProgramWithdrawalTaskSuccessAction = createAction(
    RELEASE_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeProgramWithdrawalTaskAction = createAction(
    COMPLETE_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeProgramWithdrawalTaskSuccessAction = createAction(
    COMPLETE_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelProgramWithdrawalTaskAction = createAction(
    CANCEL_PROGRAM_WITHDRAWAL_TASK,
    props<ProgramWithdrawalTaskSummary>());

export const cancelProgramWithdrawalTaskSuccessAction = createAction(
    CANCEL_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelProgramWithdrawalTaskErrorAction = createAction(
    CANCEL_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startProgramWithdrawalTaskAction = createAction(
    START_PROGRAM_WITHDRAWAL_TASK,
    props<ProgramWithdrawalTaskStarter>());

export const startProgramWithdrawalTaskSuccessAction = createAction(
    START_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startProgramWithdrawalTaskErrorAction = createAction(
    START_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateProgramWithdrawalAction = createAction(
    UPDATE_PROGRAM_WITHDRAWAL,
    props<ProgramWithdrawal>());

export const updateProgramWithdrawalSuccessAction = createAction(
    UPDATE_PROGRAM_WITHDRAWAL_SUCCESS,
    props<ProgramWithdrawal>());

export const updateProgramWithdrawalErrorAction = createAction(
    UPDATE_PROGRAM_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeProgramWithdrawalTaskAction = createAction(
    REMOVE_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeProgramWithdrawalTaskSuccessAction = createAction(
    REMOVE_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeProgramWithdrawalTaskErrorAction = createAction(
    REMOVE_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryProgramWithdrawalTaskAction = createAction(
    QUERY_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryProgramWithdrawalTaskSuccessAction = createAction(
    QUERY_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryProgramWithdrawalTaskErrorAction = createAction(
    QUERY_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newProgramWithdrawalTaskAction = createAction(
    NEW_PROGRAM_WITHDRAWAL_TASK);

export const reloadProgramWithdrawalPageAction = createAction(
    RELOAD_PROGRAM_WITHDRAWAL_PAGE);

export const loadProgramWithdrawalAction = createAction(
    LOAD_PROGRAM_WITHDRAWAL,
    props<ProgramWithdrawal>());

export const resetProgramWithdrawalAction = createAction(
    RESET_PROGRAM_WITHDRAWAL);


//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<ProgramWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<ProgramWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<ProgramWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<ProgramWithdrawal>());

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
