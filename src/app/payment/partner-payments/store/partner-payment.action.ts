import {createAction, props} from '@ngrx/store';
import {
    PartnerPayment,
    PartnerPaymentRecordSummary,
    PartnerPaymentRecordSummaryResult,
    PartnerPaymentResult,
    PartnerPaymentTaskSummary,
    PartnerPaymentTaskSummaryResult
} from '@app/shared/models/partner-payment.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {PartnerPaymentTaskStarter} from "@app/shared/models/partner-payment-task-starter.model";
import {PartnerPaymentTransaction} from "@app/shared/models/partner-payment-transaction.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {PartnerPaymentWithdrawal} from "@app/shared/models/partner-payment-withdrawal.model";

export const FIND_ASSIGNED_PARTNER_PAYMENTS = '[PartnerPayment] Find Assigned PartnerPayments';
export const FIND_ASSIGNED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Assigned PartnerPayments Success';
export const FIND_ASSIGNED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Assigned PartnerPayments Error';
export const FIND_POOLED_PARTNER_PAYMENTS = '[PartnerPayment] Find Pooled PartnerPayments';
export const FIND_POOLED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Pooled PartnerPayments Success';
export const FIND_POOLED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Pooled PartnerPayments Error';

export const FIND_RECORD_PARTNER_PAYMENTS = '[PartnerPayment] Find Archived PartnerPayments';
export const FIND_RECORD_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Archived PartnerPayments Success';
export const FIND_RECORD_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Archived PartnerPayments Error';

export const FIND_ARCHIVED_PARTNER_PAYMENTS = '[PartnerPayment] Find Archived PartnerPayments';
export const FIND_ARCHIVED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Archived PartnerPayments Success';
export const FIND_ARCHIVED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Archived PartnerPayments Error';

export const COUNT_ASSIGNED_PARTNER_PAYMENT = '[PartnerPayment] Count Assigned PartnerPayments';
export const COUNT_ASSIGNED_PARTNER_PAYMENT_SUCCESS = '[PartnerPayment] Count Assigned PartnerPayments Success';
export const COUNT_ASSIGNED_PARTNER_PAYMENT_ERROR = '[PartnerPayment] Count Assigned PartnerPayments Error';
export const COUNT_POOLED_PARTNER_PAYMENT = '[PartnerPayment] Count Pooled PartnerPayments';
export const COUNT_POOLED_PARTNER_PAYMENT_SUCCESS = '[PartnerPayment] Count Pooled PartnerPayments Success';
export const COUNT_POOLED_PARTNER_PAYMENT_ERROR = '[PartnerPayment] Count Pooled PartnerPayments Error';

export const FIND_PARTNER_PAYMENT_TASK_BY_TASK_ID = '[PartnerPayment] Find PartnerPayment Task By Task Id';
export const FIND_PARTNER_PAYMENT_TASK_BY_TASK_ID_SUCCESS = '[PartnerPayment] Find PartnerPayment Task By Task Id Success';
export const FIND_PARTNER_PAYMENT_TASK_BY_TASK_ID_ERROR = '[PartnerPayment] Find PartnerPayment Task By Task Id Error';
export const FIND_PARTNER_PAYMENT_RECORD_BY_RECORD_ID = '[PartnerPayment] Find PartnerPayment Record By Record Id';
export const FIND_PARTNER_PAYMENT_RECORD_BY_RECORD_ID_SUCCESS = '[PartnerPayment] Find PartnerPayment Record By Record Id Success';
export const FIND_PARTNER_PAYMENT_RECORD_BY_RECORD_ID_ERROR = '[PartnerPayment] Find PartnerPayment Record By Record Id Error';
export const START_PARTNER_PAYMENT_TASK = '[PartnerPayment] Start PartnerPayment Task';
export const START_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Start PartnerPayment Task Success';
export const START_PARTNER_PAYMENT_TASK_ERROR = '[PartnerPayment] Start PartnerPayment Task Error';
export const CLAIM_PARTNER_PAYMENT_TASK = '[PartnerPayment] Claim PartnerPayment Task';
export const CLAIM_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Claim PartnerPayment Task Success';
export const RELEASE_PARTNER_PAYMENT_TASK = '[PartnerPayment] Release PartnerPayment Task';
export const RELEASE_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Release PartnerPayment Task Success';
export const COMPLETE_PARTNER_PAYMENT_TASK = '[PartnerPayment] Complete PartnerPayment Task';
export const COMPLETE_AND_PRINT_PARTNER_PAYMENT_TASK = '[PartnerPayment] Complete And Print PartnerPayment Task';
export const COMPLETE_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Complete PartnerPayment Task Success';
export const COMPLETE_PARTNER_PAYMENT_TASK_ERROR = '[PartnerPayment] Complete PartnerPayment Task Error';
export const CANCEL_PARTNER_PAYMENT_TASK = '[PartnerPayment] Cancel PartnerPayment Task';
export const CANCEL_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Cancel PartnerPayment Task Success';
export const CANCEL_PARTNER_PAYMENT_TASK_ERROR = '[PartnerPayment] Cancel PartnerPayment Task Error';
export const REMOVE_PARTNER_PAYMENT_TASK = '[PartnerPayment] Remove PartnerPayment Task';
export const REMOVE_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Remove PartnerPayment Task Success';
export const REMOVE_PARTNER_PAYMENT_TASK_ERROR = '[PartnerPayment] Remove PartnerPayment Task Error';

export const FIND_PAGED_PARTNER_PAYMENTS = '[PartnerPayment] Find Paged PartnerPayments';
export const FIND_PAGED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Paged PartnerPayments Success';
export const FIND_PAGED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Paged PartnerPayments Error';
export const FIND_PARTNER_PAYMENT_BY_REFERENCE_NO = '[PartnerPayment] Find Assigned PartnerPayment By Reference No';
export const FIND_PARTNER_PAYMENT_BY_REFERENCE_NO_SUCCESS = '[PartnerPayment] Find Assigned PartnerPayment By Reference No Success';
export const FIND_PARTNER_PAYMENT_BY_REFERENCE_NO_ERROR = '[PartnerPayment] Find Assigned PartnerPayment By Reference No Error';
export const UPDATE_PARTNER_PAYMENT = '[PartnerPayment] Update PartnerPayment';
export const UPDATE_PARTNER_PAYMENT_SUCCESS = '[PartnerPayment] Update PartnerPayment Success';
export const UPDATE_PARTNER_PAYMENT_ERROR = '[PartnerPayment] Update PartnerPayment Error';

export const QUERY_PARTNER_PAYMENT_TASK = '[PartnerPayment] Query PartnerPayment task';
export const QUERY_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Query PartnerPayment task success';
export const QUERY_PARTNER_PAYMENT_TASK_ERROR = '[PartnerPayment] Query PartnerPayment task error';
export const NEW_PARTNER_PAYMENT_TASK = '[PartnerPayment] New PartnerPayment';
export const RELOAD_PARTNER_PAYMENT_PAGE = '[PartnerPayment] Reload PartnerPayment page';
export const LOAD_PARTNER_PAYMENT = '[PartnerPayment] Load PartnerPayment';
export const RESET_PARTNER_PAYMENT = '[PartnerPayment] Reset PartnerPayment';

// withdrawal
export const FIND_PARTNER_PAYMENT_WITHDRAWALS = '[PartnerPayment] Find PartnerPayment Withdrawal';
export const FIND_PARTNER_PAYMENT_WITHDRAWALS_SUCCESS = '[PartnerPayment] Find PartnerPayment Withdrawal  Success';
export const FIND_PARTNER_PAYMENT_WITHDRAWALS_ERROR = '[PartnerPayment] Find PartnerPayment Withdrawal  Error';

// transaction
export const FIND_PARTNER_PAYMENT_TRANSACTIONS = '[PartnerPayment] Find PartnerPayment Transaction';
export const FIND_PARTNER_PAYMENT_TRANSACTIONS_SUCCESS = '[PartnerPayment] Find PartnerPayment Transaction  Success';
export const FIND_PARTNER_PAYMENT_TRANSACTIONS_ERROR = '[PartnerPayment] Find PartnerPayment Transaction  Error';
export const ADD_PARTNER_PAYMENT_TRANSACTION = '[PartnerPayment] Add PartnerPayment Transaction';
export const ADD_PARTNER_PAYMENT_TRANSACTION_SUCCESS = '[PartnerPayment] Add PartnerPayment Transaction  Success';
export const ADD_PARTNER_PAYMENT_TRANSACTION_ERROR = '[PartnerPayment] Add PartnerPayment Transaction  Error';
export const UPDATE_PARTNER_PAYMENT_TRANSACTION = '[PartnerPayment] Update PartnerPayment Transaction';
export const UPDATE_PARTNER_PAYMENT_TRANSACTION_SUCCESS = '[PartnerPayment] Update PartnerPayment Transaction  Success';
export const UPDATE_PARTNER_PAYMENT_TRANSACTION_ERROR = '[PartnerPayment] Update PartnerPayment Transaction  Error';
export const DELETE_PARTNER_PAYMENT_TRANSACTION = '[PartnerPayment] Delete PartnerPayment Transaction';
export const DELETE_PARTNER_PAYMENT_TRANSACTION_SUCCESS = '[PartnerPayment] Delete PartnerPayment Transaction  Success';
export const DELETE_PARTNER_PAYMENT_TRANSACTION_ERROR = '[PartnerPayment] Delete PartnerPayment Transaction  Error';

// undisbursed
export const FIND_UNDISBURSED_KWDS_WITHDRAWALS = '[PartnerPayment] Find undisbursed KWDS withdrawals';
export const FIND_UNDISBURSED_KWDS_WITHDRAWALS_SUCCESS = '[PartnerPayment] Find KWDS withdrawals success';
export const FIND_UNDISBURSED_KWDS_WITHDRAWALS_ERROR = '[PartnerPayment] Find undisbursed KWDS withdrawals error';
export const FIND_UNDISBURSED_ATM101_WITHDRAWALS = '[PartnerPayment] Find undisbursed ATM101 withdrawals';
export const FIND_UNDISBURSED_ATM101_WITHDRAWALS_SUCCESS = '[PartnerPayment] Find ATM101 withdrawals success';
export const FIND_UNDISBURSED_ATM101_WITHDRAWALS_ERROR = '[PartnerPayment] Find undisbursed ATM101 withdrawals error';


export const findPartnerPaymentByReferenceNoAction = createAction(
    FIND_PARTNER_PAYMENT_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findPartnerPaymentByReferenceNoSuccessAction = createAction(
    FIND_PARTNER_PAYMENT_BY_REFERENCE_NO_SUCCESS,
    props<PartnerPayment>());

export const findPartnerPaymentByReferenceNoErrorAction = createAction(
    FIND_PARTNER_PAYMENT_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordPartnerPaymentsAction = createAction(
    FIND_RECORD_PARTNER_PAYMENTS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordPartnerPaymentsSuccessAction = createAction(
    FIND_RECORD_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentRecordSummaryResult>());

export const findRecordPartnerPaymentsErrorAction = createAction(
    FIND_RECORD_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findAssignedPartnerPaymentsAction = createAction(
    FIND_ASSIGNED_PARTNER_PAYMENTS,
    props<{ filter?: string, page?: number }>());

export const findAssignedPartnerPaymentsSuccessAction = createAction(
    FIND_ASSIGNED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentTaskSummaryResult>());

export const findAssignedPartnerPaymentsErrorAction = createAction(
    FIND_ASSIGNED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findPooledPartnerPaymentsAction = createAction(
    FIND_POOLED_PARTNER_PAYMENTS,
    props<{ filter: string, page: number }>());

export const findPooledPartnerPaymentsSuccessAction = createAction(
    FIND_POOLED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentTaskSummaryResult>());

export const findPooledPartnerPaymentsErrorAction = createAction(
    FIND_POOLED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findArchivedPartnerPaymentsAction = createAction(
    FIND_ARCHIVED_PARTNER_PAYMENTS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedPartnerPaymentsSuccessAction = createAction(
    FIND_ARCHIVED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentRecordSummaryResult>());

export const findArchivedPartnerPaymentsErrorAction = createAction(
    FIND_ARCHIVED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const countAssignedPartnerPaymentAction = createAction(
    COUNT_ASSIGNED_PARTNER_PAYMENT);

export const countAssignedPartnerPaymentSuccessAction = createAction(
    COUNT_ASSIGNED_PARTNER_PAYMENT_SUCCESS,
    props<{ count: number }>());

export const countAssignedPartnerPaymentErrorAction = createAction(
    COUNT_ASSIGNED_PARTNER_PAYMENT_ERROR,
    props<ApplicationError>());

export const countPooledPartnerPaymentAction = createAction(
    COUNT_POOLED_PARTNER_PAYMENT);

export const countPooledPartnerPaymentSuccessAction = createAction(
    COUNT_POOLED_PARTNER_PAYMENT_SUCCESS,
    props<{ count: number }>());

export const countPooledPartnerPaymentErrorAction = createAction(
    COUNT_POOLED_PARTNER_PAYMENT_ERROR,
    props<ApplicationError>());

export const findPagedPartnerPaymentsAction = createAction(
    FIND_PAGED_PARTNER_PAYMENTS,
    props<{ filter: string, page: number }>());

export const findPagedPartnerPaymentsSuccessAction = createAction(
    FIND_PAGED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentResult>());

export const findPagedPartnerPaymentsErrorAction = createAction(
    FIND_PAGED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findPartnerPaymentTaskByTaskIdAction = createAction(
    FIND_PARTNER_PAYMENT_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findPartnerPaymentTaskByTaskIdSuccessAction = createAction(
    FIND_PARTNER_PAYMENT_TASK_BY_TASK_ID_SUCCESS,
    props<PartnerPaymentTaskSummary>());

export const findPartnerPaymentTaskByTaskIdErrorAction = createAction(
    FIND_PARTNER_PAYMENT_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findPartnerPaymentRecordByRecordIdAction = createAction(
    FIND_PARTNER_PAYMENT_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findPartnerPaymentRecordByRecordIdSuccessAction = createAction(
    FIND_PARTNER_PAYMENT_RECORD_BY_RECORD_ID_SUCCESS,
    props<PartnerPaymentRecordSummary>());

export const findPartnerPaymentRecordByRecordIdErrorAction = createAction(
    FIND_PARTNER_PAYMENT_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimPartnerPaymentTaskAction = createAction(
    CLAIM_PARTNER_PAYMENT_TASK,
    props<{ taskId: string }>());

export const claimPartnerPaymentTaskSuccessAction = createAction(
    CLAIM_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releasePartnerPaymentTaskAction = createAction(
    RELEASE_PARTNER_PAYMENT_TASK,
    props<{ taskId: string }>());

export const releasePartnerPaymentTaskSuccessAction = createAction(
    RELEASE_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completePartnerPaymentTaskAction = createAction(
    COMPLETE_PARTNER_PAYMENT_TASK,
    props<{ taskId: string }>());

export const completePartnerPaymentTaskSuccessAction = createAction(
    COMPLETE_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelPartnerPaymentTaskAction = createAction(
    CANCEL_PARTNER_PAYMENT_TASK,
    props<PartnerPaymentTaskSummary>());

export const cancelPartnerPaymentTaskSuccessAction = createAction(
    CANCEL_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelPartnerPaymentTaskErrorAction = createAction(
    CANCEL_PARTNER_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const startPartnerPaymentTaskAction = createAction(
    START_PARTNER_PAYMENT_TASK,
    props<PartnerPaymentTaskStarter>());

export const startPartnerPaymentTaskSuccessAction = createAction(
    START_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startPartnerPaymentTaskErrorAction = createAction(
    START_PARTNER_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const updatePartnerPaymentAction = createAction(
    UPDATE_PARTNER_PAYMENT,
    props<PartnerPayment>());

export const updatePartnerPaymentSuccessAction = createAction(
    UPDATE_PARTNER_PAYMENT_SUCCESS,
    props<PartnerPayment>());

export const updatePartnerPaymentErrorAction = createAction(
    UPDATE_PARTNER_PAYMENT_ERROR,
    props<ApplicationError>());

export const removePartnerPaymentTaskAction = createAction(
    REMOVE_PARTNER_PAYMENT_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removePartnerPaymentTaskSuccessAction = createAction(
    REMOVE_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removePartnerPaymentTaskErrorAction = createAction(
    REMOVE_PARTNER_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const queryPartnerPaymentTaskAction = createAction(
    QUERY_PARTNER_PAYMENT_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryPartnerPaymentTaskSuccessAction = createAction(
    QUERY_PARTNER_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryPartnerPaymentTaskErrorAction = createAction(
    QUERY_PARTNER_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const newPartnerPaymentTaskAction = createAction(
    NEW_PARTNER_PAYMENT_TASK);

export const reloadPartnerPaymentPageAction = createAction(
    RELOAD_PARTNER_PAYMENT_PAGE);

export const loadPartnerPaymentAction = createAction(
    LOAD_PARTNER_PAYMENT,
    props<PartnerPayment>());

export const resetPartnerPaymentAction = createAction(
    RESET_PARTNER_PAYMENT);


//  withdrawal

export const findPartnerPaymentWithdrawalsAction = createAction(
    FIND_PARTNER_PAYMENT_WITHDRAWALS,
    props<PartnerPayment>());

export const findPartnerPaymentWithdrawalsSuccessAction = createAction(
    FIND_PARTNER_PAYMENT_WITHDRAWALS_SUCCESS,
    props<{ withdrawals: PartnerPaymentWithdrawal[] }>());

export const findPartnerPaymentWithdrawalsErrorAction = createAction(
    FIND_PARTNER_PAYMENT_WITHDRAWALS_ERROR,
    props<ApplicationError>());

//  transaction

export const findPartnerPaymentTransactionsAction = createAction(
    FIND_PARTNER_PAYMENT_TRANSACTIONS,
    props<PartnerPayment>());

export const findPartnerPaymentTransactionsSuccessAction = createAction(
    FIND_PARTNER_PAYMENT_TRANSACTIONS_SUCCESS,
    props<{ transactions: PartnerPaymentTransaction[] }>());

export const findPartnerPaymentTransactionsErrorAction = createAction(
    FIND_PARTNER_PAYMENT_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addPartnerPaymentTransactionAction = createAction(
    ADD_PARTNER_PAYMENT_TRANSACTION,
    props<{ payment: PartnerPayment, transaction: PartnerPaymentTransaction }>());

export const addPartnerPaymentTransactionSuccessAction = createAction(
    ADD_PARTNER_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addPartnerPaymentTransactionErrorAction = createAction(
    ADD_PARTNER_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updatePartnerPaymentTransactionAction = createAction(
    UPDATE_PARTNER_PAYMENT_TRANSACTION,
    props<{ payment: PartnerPayment, transaction: PartnerPaymentTransaction }>());

export const updatePartnerPaymentTransactionSuccessAction = createAction(
    UPDATE_PARTNER_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updatePartnerPaymentTransactionErrorAction = createAction(
    UPDATE_PARTNER_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deletePartnerPaymentTransactionAction = createAction(
    DELETE_PARTNER_PAYMENT_TRANSACTION,
    props<{ payment: PartnerPayment, transaction: PartnerPaymentTransaction }>());

export const deletePartnerPaymentTransactionSuccessAction = createAction(
    DELETE_PARTNER_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deletePartnerPaymentTransactionErrorAction = createAction(
    DELETE_PARTNER_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());


// undisbursed kwds,atm101
export const findUndisbursedKwdsWithdrawalsAction = createAction(
    FIND_UNDISBURSED_KWDS_WITHDRAWALS,
    props<{ cappedAmount: number }>());

export const findUndisbursedKwdsWithdrawalsSuccessAction = createAction(
    FIND_UNDISBURSED_KWDS_WITHDRAWALS_SUCCESS,
    props<{ withdrawals: Withdrawal[] }>());

export const findUndisbursedKwdsWithdrawalsErrorAction = createAction(
    FIND_UNDISBURSED_KWDS_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findUndisbursedAtm101WithdrawalsAction = createAction(
    FIND_UNDISBURSED_ATM101_WITHDRAWALS,
    props<{ cappedAmount: number }>());

export const findUndisbursedAtm101WithdrawalsSuccessAction = createAction(
    FIND_UNDISBURSED_ATM101_WITHDRAWALS_SUCCESS,
    props<{ withdrawals: Withdrawal[] }>());

export const findUndisbursedAtm101WithdrawalsErrorAction = createAction(
    FIND_UNDISBURSED_ATM101_WITHDRAWALS_ERROR,
    props<ApplicationError>());
