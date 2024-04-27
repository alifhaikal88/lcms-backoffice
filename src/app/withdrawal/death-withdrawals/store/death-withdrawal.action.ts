import {createAction, props} from '@ngrx/store';
import {
    DeathWithdrawal,
    DeathWithdrawalRecordSummary,
    DeathWithdrawalRecordSummaryResult,
    DeathWithdrawalResult,
    DeathWithdrawalTaskSummary,
    DeathWithdrawalTaskSummaryResult
} from '@app/shared/models/death-withdrawal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DeathWithdrawalTaskStarter} from "@app/shared/models/death-withdrawal-task-starter.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {DeathWithdrawalBeneficiary} from "@app/shared/models/death-withdrawal-beneficiary.model";

export const FIND_ASSIGNED_DEATH_WITHDRAWALS = '[DeathWithdrawal] Find Assigned DeathWithdrawals';
export const FIND_ASSIGNED_DEATH_WITHDRAWALS_SUCCESS = '[DeathWithdrawal] Find Assigned DeathWithdrawals Success';
export const FIND_ASSIGNED_DEATH_WITHDRAWALS_ERROR = '[DeathWithdrawal] Find Assigned DeathWithdrawals Error';
export const FIND_POOLED_DEATH_WITHDRAWALS = '[DeathWithdrawal] Find Pooled DeathWithdrawals';
export const FIND_POOLED_DEATH_WITHDRAWALS_SUCCESS = '[DeathWithdrawal] Find Pooled DeathWithdrawals Success';
export const FIND_POOLED_DEATH_WITHDRAWALS_ERROR = '[DeathWithdrawal] Find Pooled DeathWithdrawals Error';

export const FIND_RECORD_DEATH_WITHDRAWALS = '[DeathWithdrawal] Find Archived DeathWithdrawals';
export const FIND_RECORD_DEATH_WITHDRAWALS_SUCCESS = '[DeathWithdrawal] Find Archived DeathWithdrawals Success';
export const FIND_RECORD_DEATH_WITHDRAWALS_ERROR = '[DeathWithdrawal] Find Archived DeathWithdrawals Error';
export const FIND_ARCHIVED_DEATH_WITHDRAWALS = '[DeathWithdrawal] Find Archived DeathWithdrawals';
export const FIND_ARCHIVED_DEATH_WITHDRAWALS_SUCCESS = '[DeathWithdrawal] Find Archived DeathWithdrawals Success';
export const FIND_ARCHIVED_DEATH_WITHDRAWALS_ERROR = '[DeathWithdrawal] Find Archived DeathWithdrawals Error';

export const COUNT_ASSIGNED_DEATH_WITHDRAWAL = '[DeathWithdrawal] Count Assigned DeathWithdrawals';
export const COUNT_ASSIGNED_DEATH_WITHDRAWAL_SUCCESS = '[DeathWithdrawal] Count Assigned DeathWithdrawals Success';
export const COUNT_ASSIGNED_DEATH_WITHDRAWAL_ERROR = '[DeathWithdrawal] Count Assigned DeathWithdrawals Error';
export const COUNT_POOLED_DEATH_WITHDRAWAL = '[DeathWithdrawal] Count Pooled DeathWithdrawals';
export const COUNT_POOLED_DEATH_WITHDRAWAL_SUCCESS = '[DeathWithdrawal] Count Pooled DeathWithdrawals Success';
export const COUNT_POOLED_DEATH_WITHDRAWAL_ERROR = '[DeathWithdrawal] Count Pooled DeathWithdrawals Error';

export const FIND_DEATH_WITHDRAWAL_TASK_BY_TASK_ID = '[DeathWithdrawal] Find DeathWithdrawal Task By Task Id';
export const FIND_DEATH_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[DeathWithdrawal] Find DeathWithdrawal Task By Task Id Success';
export const FIND_DEATH_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[DeathWithdrawal] Find DeathWithdrawal Task By Task Id Error';
export const FIND_DEATH_WITHDRAWAL_RECORD_BY_RECORD_ID = '[DeathWithdrawal] Find DeathWithdrawal Record By Record Id';
export const FIND_DEATH_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS = '[DeathWithdrawal] Find DeathWithdrawal Record By Record Id Success';
export const FIND_DEATH_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR = '[DeathWithdrawal] Find DeathWithdrawal Record By Record Id Error';
export const START_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Start DeathWithdrawal Task';
export const START_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Start DeathWithdrawal Task Success';
export const START_DEATH_WITHDRAWAL_TASK_ERROR = '[DeathWithdrawal] Start DeathWithdrawal Task Error';
export const CLAIM_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Claim DeathWithdrawal Task';
export const CLAIM_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Claim DeathWithdrawal Task Success';
export const RELEASE_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Release DeathWithdrawal Task';
export const RELEASE_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Release DeathWithdrawal Task Success';
export const COMPLETE_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Complete DeathWithdrawal Task';
export const COMPLETE_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Complete DeathWithdrawal Task Success';
export const COMPLETE_DEATH_WITHDRAWAL_TASK_ERROR = '[DeathWithdrawal] Complete DeathWithdrawal Task Error';
export const CANCEL_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Cancel DeathWithdrawal Task';
export const CANCEL_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Cancel DeathWithdrawal Task Success';
export const CANCEL_DEATH_WITHDRAWAL_TASK_ERROR = '[DeathWithdrawal] Cancel DeathWithdrawal Task Error';
export const REMOVE_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Remove DeathWithdrawal Task';
export const REMOVE_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Remove DeathWithdrawal Task Success';
export const REMOVE_DEATH_WITHDRAWAL_TASK_ERROR = '[DeathWithdrawal] Remove DeathWithdrawal Task Error';

export const FIND_PAGED_DEATH_WITHDRAWALS = '[DeathWithdrawal] Find Paged DeathWithdrawals';
export const FIND_PAGED_DEATH_WITHDRAWALS_SUCCESS = '[DeathWithdrawal] Find Paged DeathWithdrawals Success';
export const FIND_PAGED_DEATH_WITHDRAWALS_ERROR = '[DeathWithdrawal] Find Paged DeathWithdrawals Error';
export const FIND_DEATH_WITHDRAWAL_BY_REFERENCE_NO = '[DeathWithdrawal] Find Assigned DeathWithdrawal By Reference No';
export const FIND_DEATH_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[DeathWithdrawal] Find Assigned DeathWithdrawal By Reference No Success';
export const FIND_DEATH_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[DeathWithdrawal] Find Assigned DeathWithdrawal By Reference No Error';
export const UPDATE_DEATH_WITHDRAWAL = '[DeathWithdrawal] Update DeathWithdrawal';
export const UPDATE_DEATH_WITHDRAWAL_SUCCESS = '[DeathWithdrawal] Update DeathWithdrawal Success';
export const UPDATE_DEATH_WITHDRAWAL_ERROR = '[DeathWithdrawal] Update DeathWithdrawal Error';

export const QUERY_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] Query DeathWithdrawal task';
export const QUERY_DEATH_WITHDRAWAL_TASK_SUCCESS = '[DeathWithdrawal] Query DeathWithdrawal task success';
export const QUERY_DEATH_WITHDRAWAL_TASK_ERROR = '[DeathWithdrawal] Query DeathWithdrawal task error';
export const NEW_DEATH_WITHDRAWAL_TASK = '[DeathWithdrawal] New DeathWithdrawal';
export const RELOAD_DEATH_WITHDRAWAL_PAGE = '[DeathWithdrawal] Reload DeathWithdrawal page';
export const LOAD_DEATH_WITHDRAWAL = '[DeathWithdrawal] Load DeathWithdrawal';
export const RESET_DEATH_WITHDRAWAL = '[DeathWithdrawal] Reset DeathWithdrawal';

// related
// beneficiares
export const FIND_DEATH_WITHDRAWAL_BENEFICIARIES = '[DeathWithdrawal] Find Death   Withdrawal Beneficiaries';
export const FIND_DEATH_WITHDRAWAL_BENEFICIARIES_SUCCESS = '[DeathWithdrawal] Find Death Withdrawal Beneficiaries By Id Success';
export const FIND_DEATH_WITHDRAWAL_BENEFICIARIES_ERROR = '[DeathWithdrawal] Find Death Withdrawal Beneficiaries By Id Error';
export const ADD_DEATH_WITHDRAWAL_BENEFICIARY = '[DeathWithdrawal] Add Death   Withdrawal Beneficiary';
export const ADD_DEATH_WITHDRAWAL_BENEFICIARY_SUCCESS = '[DeathWithdrawal] Add Death Withdrawal Beneficiary By Id Success';
export const ADD_DEATH_WITHDRAWAL_BENEFICIARY_ERROR = '[DeathWithdrawal] Add Death Withdrawal Beneficiary By Id Error';
export const UPDATE_DEATH_WITHDRAWAL_BENEFICIARY = '[DeathWithdrawal] Update Death   Withdrawal Beneficiary';
export const UPDATE_DEATH_WITHDRAWAL_BENEFICIARY_SUCCESS = '[DeathWithdrawal] Update Death Withdrawal Beneficiary By Id Success';
export const UPDATE_DEATH_WITHDRAWAL_BENEFICIARY_ERROR = '[DeathWithdrawal] Update Death Withdrawal Beneficiary By Id Error';
export const DELETE_DEATH_WITHDRAWAL_BENEFICIARY = '[DeathWithdrawal] Delete Death   Withdrawal Beneficiary';
export const DELETE_DEATH_WITHDRAWAL_BENEFICIARY_SUCCESS = '[DeathWithdrawal] Delete Death Withdrawal Beneficiary By Id Success';
export const DELETE_DEATH_WITHDRAWAL_BENEFICIARY_ERROR = '[DeathWithdrawal] Delete Death Withdrawal Beneficiary By Id Error';

// transactions
export const FIND_WITHDRAWAL_TRANSACTIONS = '[DeathWithdrawal] Find     Withdrawal Transaction';
export const FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS = '[DeathWithdrawal] Find Withdrawal Transaction By Id Success';
export const FIND_WITHDRAWAL_TRANSACTIONS_ERROR = '[DeathWithdrawal] Find Withdrawal Transaction By Id Error';

// documents
export const FIND_WITHDRAWAL_DOCUMENTS = '[DeathWithdrawal] Find  Withdrawal Doc';
export const FIND_WITHDRAWAL_DOCUMENTS_SUCCESS = '[DeathWithdrawal] Find  Withdrawal Doc By Id Success';
export const FIND_WITHDRAWAL_DOCUMENTS_ERROR = '[DeathWithdrawal] Find  Withdrawal Doc By Id Error';
export const PICKUP_WITHDRAWAL_DOCUMENT = '[DeathWithdrawal] Pickup  Withdrawal Document';
export const PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS = '[DeathWithdrawal] Pickup  Withdrawal Document Success';
export const PICKUP_WITHDRAWAL_DOCUMENT_ERROR = '[DeathWithdrawal] Pickup  Withdrawal Document Error';

// document checklist
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[DeathWithdrawal] Find  Withdrawal Doc Checklist';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[DeathWithdrawal] Find  Withdrawal Doc Checklist By Id Success';
export const FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[DeathWithdrawal] Find  Withdrawal Doc Checklist By Id Error';

// budget
export const FIND_TODAY_WITHDRAWAL_BUDGET = '[DeathWithdrawal] Find  Withdrawal Budget';
export const FIND_TODAY_WITHDRAWAL_BUDGET_SUCCESS = '[DeathWithdrawal] Find Withdrawal Budget By Id Success';
export const FIND_TODAY_WITHDRAWAL_BUDGET_ERROR = '[DeathWithdrawal] Find Withdrawal Budget By Id Error';

export const findDeathWithdrawalByReferenceNoAction = createAction(
    FIND_DEATH_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findDeathWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_DEATH_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<DeathWithdrawal>());

export const findDeathWithdrawalByReferenceNoErrorAction = createAction(
    FIND_DEATH_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordDeathWithdrawalsAction = createAction(
    FIND_RECORD_DEATH_WITHDRAWALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordDeathWithdrawalsSuccessAction = createAction(
    FIND_RECORD_DEATH_WITHDRAWALS_SUCCESS,
    props<DeathWithdrawalRecordSummaryResult>());

export const findRecordDeathWithdrawalsErrorAction = createAction(
    FIND_RECORD_DEATH_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findAssignedDeathWithdrawalsAction = createAction(
    FIND_ASSIGNED_DEATH_WITHDRAWALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedDeathWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_DEATH_WITHDRAWALS_SUCCESS,
    props<DeathWithdrawalTaskSummaryResult>());

export const findAssignedDeathWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_DEATH_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledDeathWithdrawalsAction = createAction(
    FIND_POOLED_DEATH_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPooledDeathWithdrawalsSuccessAction = createAction(
    FIND_POOLED_DEATH_WITHDRAWALS_SUCCESS,
    props<DeathWithdrawalTaskSummaryResult>());

export const findPooledDeathWithdrawalsErrorAction = createAction(
    FIND_POOLED_DEATH_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findArchivedDeathWithdrawalsAction = createAction(
    FIND_ARCHIVED_DEATH_WITHDRAWALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedDeathWithdrawalsSuccessAction = createAction(
    FIND_ARCHIVED_DEATH_WITHDRAWALS_SUCCESS,
    props<DeathWithdrawalRecordSummaryResult>());

export const findArchivedDeathWithdrawalsErrorAction = createAction(
    FIND_ARCHIVED_DEATH_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const countAssignedDeathWithdrawalAction = createAction(
    COUNT_ASSIGNED_DEATH_WITHDRAWAL);

export const countAssignedDeathWithdrawalSuccessAction = createAction(
    COUNT_ASSIGNED_DEATH_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedDeathWithdrawalErrorAction = createAction(
    COUNT_ASSIGNED_DEATH_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const countPooledDeathWithdrawalAction = createAction(
    COUNT_POOLED_DEATH_WITHDRAWAL);

export const countPooledDeathWithdrawalSuccessAction = createAction(
    COUNT_POOLED_DEATH_WITHDRAWAL_SUCCESS,
    props<{ count: number }>());

export const countPooledDeathWithdrawalErrorAction = createAction(
    COUNT_POOLED_DEATH_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const findPagedDeathWithdrawalsAction = createAction(
    FIND_PAGED_DEATH_WITHDRAWALS,
    props<{ filter: string, page: number }>());

export const findPagedDeathWithdrawalsSuccessAction = createAction(
    FIND_PAGED_DEATH_WITHDRAWALS_SUCCESS,
    props<DeathWithdrawalResult>());

export const findPagedDeathWithdrawalsErrorAction = createAction(
    FIND_PAGED_DEATH_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findDeathWithdrawalTaskByTaskIdAction = createAction(
    FIND_DEATH_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findDeathWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_DEATH_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<DeathWithdrawalTaskSummary>());

export const findDeathWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_DEATH_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findDeathWithdrawalRecordByRecordIdAction = createAction(
    FIND_DEATH_WITHDRAWAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findDeathWithdrawalRecordByRecordIdSuccessAction = createAction(
    FIND_DEATH_WITHDRAWAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<DeathWithdrawalRecordSummary>());

export const findDeathWithdrawalRecordByRecordIdErrorAction = createAction(
    FIND_DEATH_WITHDRAWAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimDeathWithdrawalTaskAction = createAction(
    CLAIM_DEATH_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const claimDeathWithdrawalTaskSuccessAction = createAction(
    CLAIM_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseDeathWithdrawalTaskAction = createAction(
    RELEASE_DEATH_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const releaseDeathWithdrawalTaskSuccessAction = createAction(
    RELEASE_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeDeathWithdrawalTaskAction = createAction(
    COMPLETE_DEATH_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeDeathWithdrawalTaskSuccessAction = createAction(
    COMPLETE_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDeathWithdrawalTaskAction = createAction(
    CANCEL_DEATH_WITHDRAWAL_TASK,
    props<DeathWithdrawalTaskSummary>());

export const cancelDeathWithdrawalTaskSuccessAction = createAction(
    CANCEL_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDeathWithdrawalTaskErrorAction = createAction(
    CANCEL_DEATH_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const startDeathWithdrawalTaskAction = createAction(
    START_DEATH_WITHDRAWAL_TASK,
    props<DeathWithdrawalTaskStarter>());

export const startDeathWithdrawalTaskSuccessAction = createAction(
    START_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startDeathWithdrawalTaskErrorAction = createAction(
    START_DEATH_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateDeathWithdrawalAction = createAction(
    UPDATE_DEATH_WITHDRAWAL,
    props<DeathWithdrawal>());

export const updateDeathWithdrawalSuccessAction = createAction(
    UPDATE_DEATH_WITHDRAWAL_SUCCESS,
    props<DeathWithdrawal>());

export const updateDeathWithdrawalErrorAction = createAction(
    UPDATE_DEATH_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeDeathWithdrawalTaskAction = createAction(
    REMOVE_DEATH_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeDeathWithdrawalTaskSuccessAction = createAction(
    REMOVE_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeDeathWithdrawalTaskErrorAction = createAction(
    REMOVE_DEATH_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const queryDeathWithdrawalTaskAction = createAction(
    QUERY_DEATH_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryDeathWithdrawalTaskSuccessAction = createAction(
    QUERY_DEATH_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryDeathWithdrawalTaskErrorAction = createAction(
    QUERY_DEATH_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const newDeathWithdrawalTaskAction = createAction(
    NEW_DEATH_WITHDRAWAL_TASK);

export const reloadDeathWithdrawalPageAction = createAction(
    RELOAD_DEATH_WITHDRAWAL_PAGE);

export const loadDeathWithdrawalAction = createAction(
    LOAD_DEATH_WITHDRAWAL,
    props<DeathWithdrawal>());

export const resetDeathWithdrawalAction = createAction(
    RESET_DEATH_WITHDRAWAL);


//  beneficiary
export const findDeathWithdrawalBeneficiariesAction = createAction(
    FIND_DEATH_WITHDRAWAL_BENEFICIARIES,
    props<DeathWithdrawal>());

export const findDeathWithdrawalBeneficiariesSuccessAction = createAction(
    FIND_DEATH_WITHDRAWAL_BENEFICIARIES_SUCCESS,
    props<{ beneficiaries: DeathWithdrawalBeneficiary[] }>());

export const findDeathWithdrawalBeneficiariesErrorAction = createAction(
    FIND_DEATH_WITHDRAWAL_BENEFICIARIES_ERROR,
    props<ApplicationError>());
export const addDeathWithdrawalBeneficiaryAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY,
    props<{ withdrawal: DeathWithdrawal, beneficiary: DeathWithdrawalBeneficiary }>());

export const addDeathWithdrawalBeneficiarySuccessAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY_SUCCESS,
    props<ApplicationSuccess>());

export const addDeathWithdrawalBeneficiaryErrorAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY_ERROR,
    props<ApplicationError>());
export const updateDeathWithdrawalBeneficiaryAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY,
    props<{ withdrawal: DeathWithdrawal, beneficiary: DeathWithdrawalBeneficiary }>());

export const updateDeathWithdrawalBeneficiarySuccessAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY_SUCCESS,
    props<ApplicationSuccess>());

export const updateDeathWithdrawalBeneficiaryErrorAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY_ERROR,
    props<ApplicationError>());

export const deleteDeathWithdrawalBeneficiaryAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY,
    props<{ withdrawal: DeathWithdrawal, beneficiary: DeathWithdrawalBeneficiary }>());

export const deleteDeathWithdrawalBeneficiarySuccessAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY_SUCCESS,
    props<ApplicationSuccess>());

export const deleteDeathWithdrawalBeneficiaryErrorAction = createAction(
    ADD_DEATH_WITHDRAWAL_BENEFICIARY_ERROR,
    props<ApplicationError>());

//  transaction
export const findWithdrawalTransactionsAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS,
    props<DeathWithdrawal>());

export const findWithdrawalTransactionsSuccessAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: WithdrawalTransaction[] }>());

export const findWithdrawalTransactionsErrorAction = createAction(
    FIND_WITHDRAWAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

//  document
export const findWithdrawalDocumentsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS,
    props<DeathWithdrawal>());

export const findWithdrawalDocumentsSuccessAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findWithdrawalDocumentsErrorAction = createAction(
    FIND_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupWithdrawalDocumentAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT,
    props<DeathWithdrawal>());

export const pickupWithdrawalDocumentSuccessAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupWithdrawalDocumentErrorAction = createAction(
    PICKUP_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// document checklist
export const findWithdrawalDocumentChecklistsAction = createAction(
    FIND_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<DeathWithdrawal>());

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
