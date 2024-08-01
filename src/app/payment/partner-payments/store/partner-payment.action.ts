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
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {PartnerPaymentWithdrawal} from "@app/shared/models/partner-payment-withdrawal.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {Payment} from "@app/shared/models/payment.model";
import {PaymentTransaction} from "@app/shared/models/payment-transaction.model";
import {PaymentDocument} from "@app/shared/models/payment-document.model";

export const FIND_ASSIGNED_PARTNER_PAYMENTS = '[PartnerPayment] Find Assigned PartnerPayments';
export const FIND_ASSIGNED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Assigned PartnerPayments Success';
export const FIND_ASSIGNED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Assigned PartnerPayments Error';
export const FIND_POOLED_PARTNER_PAYMENTS = '[PartnerPayment] Find Pooled PartnerPayments';
export const FIND_POOLED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Pooled PartnerPayments Success';
export const FIND_POOLED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Pooled PartnerPayments Error';
export const FIND_ARCHIVED_PARTNER_PAYMENTS = '[PartnerPayment] Find Archived PartnerPayments';
export const FIND_ARCHIVED_PARTNER_PAYMENTS_SUCCESS = '[PartnerPayment] Find Archived PartnerPayments Success';
export const FIND_ARCHIVED_PARTNER_PAYMENTS_ERROR = '[PartnerPayment] Find Archived PartnerPayments Error';
export const COUNT_PARTNER_PAYMENT_TASK = '[PartnerPayment] Count  PartnerPayments Task';
export const COUNT_PARTNER_PAYMENT_TASK_SUCCESS = '[PartnerPayment] Count  PartnerPayments Task Success';
export const COUNT_PARTNER_PAYMENT_TASK_ERROR = '[PartnerPayment] Count  PartnerPayments Task Error';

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
export const LOAD_PARTNER_PAYMENT = '[PartnerPayment] Load PartnerPayment';
export const RESET_PARTNER_PAYMENT = '[PartnerPayment] Reset PartnerPayment';

// related
// withdrawal
export const FIND_PARTNER_PAYMENT_WITHDRAWALS = '[PartnerPayment] Find PartnerPayment Withdrawal';
export const FIND_PARTNER_PAYMENT_WITHDRAWALS_SUCCESS = '[PartnerPayment] Find PartnerPayment Withdrawal  Success';
export const FIND_PARTNER_PAYMENT_WITHDRAWALS_ERROR = '[PartnerPayment] Find PartnerPayment Withdrawal  Error';

// transactions
export const FIND_PAYMENT_TRANSACTIONS = '[PartnerPayment] Find Payment Transactions';
export const FIND_PAYMENT_TRANSACTIONS_SUCCESS = '[PartnerPayment] Find Payment TransactionsSuccess';
export const FIND_PAYMENT_TRANSACTIONS_ERROR = '[PartnerPayment] Find Payment Transactions Error';
export const ADD_PAYMENT_TRANSACTION = '[PartnerPayment] Add Payment Transaction';
export const ADD_PAYMENT_TRANSACTION_SUCCESS = '[PartnerPayment] Add Payment Transaction Success';
export const ADD_PAYMENT_TRANSACTION_ERROR = '[PartnerPayment] Add Payment Transaction Error';
export const UPDATE_PAYMENT_TRANSACTION = '[PartnerPayment] Update Payment Transaction';
export const UPDATE_PAYMENT_TRANSACTION_SUCCESS = '[PartnerPayment] Update Payment Transaction Success';
export const UPDATE_PAYMENT_TRANSACTION_ERROR = '[PartnerPayment] Update Payment Transaction Error';
export const DELETE_PAYMENT_TRANSACTION = '[PartnerPayment] Delete Payment Transaction';
export const DELETE_PAYMENT_TRANSACTION_SUCCESS = '[PartnerPayment] Delete Payment Transaction Success';
export const DELETE_PAYMENT_TRANSACTION_ERROR = '[PartnerPayment] Delete Payment Transaction Error';

// documents
export const FIND_PAYMENT_DOCUMENTS = '[PartnerPayment] Find  Payment Doc';
export const FIND_PAYMENT_DOCUMENTS_SUCCESS = '[PartnerPayment] Find  Payment Doc By Id Success';
export const FIND_PAYMENT_DOCUMENTS_ERROR = '[PartnerPayment] Find  Payment Doc By Id Error';
// todo: add, delete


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

export const findAssignedPartnerPaymentsAction = createAction(
    FIND_ASSIGNED_PARTNER_PAYMENTS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedPartnerPaymentsSuccessAction = createAction(
    FIND_ASSIGNED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentTaskSummaryResult>());

export const findAssignedPartnerPaymentsErrorAction = createAction(
    FIND_ASSIGNED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findPooledPartnerPaymentsAction = createAction(
    FIND_POOLED_PARTNER_PAYMENTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledPartnerPaymentsSuccessAction = createAction(
    FIND_POOLED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentTaskSummaryResult>());

export const findPooledPartnerPaymentsErrorAction = createAction(
    FIND_POOLED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findArchivedPartnerPaymentsAction = createAction(
    FIND_ARCHIVED_PARTNER_PAYMENTS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number }>());

export const findArchivedPartnerPaymentsSuccessAction = createAction(
    FIND_ARCHIVED_PARTNER_PAYMENTS_SUCCESS,
    props<PartnerPaymentRecordSummaryResult>());

export const findArchivedPartnerPaymentsErrorAction = createAction(
    FIND_ARCHIVED_PARTNER_PAYMENTS_ERROR,
    props<ApplicationError>());

export const countPartnerPaymentTaskAction = createAction(
    COUNT_PARTNER_PAYMENT_TASK);

export const countPartnerPaymentTaskSuccessAction = createAction(
    COUNT_PARTNER_PAYMENT_TASK_SUCCESS,
    props<TaskCount>());

export const countPartnerPaymentTaskErrorAction = createAction(
    COUNT_PARTNER_PAYMENT_TASK_ERROR,
    props<ApplicationError>());


export const findPagedPartnerPaymentsAction = createAction(
    FIND_PAGED_PARTNER_PAYMENTS,
    props<{ filter: string, limit: number, page: number }>());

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
export const findPaymentTransactionsAction = createAction(
    FIND_PAYMENT_TRANSACTIONS,
    props<Payment>());

export const findPaymentTransactionsSuccessAction = createAction(
    FIND_PAYMENT_TRANSACTIONS_SUCCESS,
    props<{ transactions: PaymentTransaction[] }>());

export const findPaymentTransactionsErrorAction = createAction(
    FIND_PAYMENT_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addPaymentTransactionAction = createAction(
    ADD_PAYMENT_TRANSACTION,
    props<{
        payment: Payment,
        transaction: PaymentTransaction
    }>());

export const addPaymentTransactionSuccessAction = createAction(
    ADD_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addPaymentTransactionErrorAction = createAction(
    ADD_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updatePaymentTransactionAction = createAction(
    UPDATE_PAYMENT_TRANSACTION,
    props<{
        payment: Payment,
        transaction: PaymentTransaction
    }>());

export const updatePaymentTransactionSuccessAction = createAction(
    UPDATE_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updatePaymentTransactionErrorAction = createAction(
    UPDATE_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deletePaymentTransactionAction = createAction(
    DELETE_PAYMENT_TRANSACTION,
    props<{
        payment: Payment,
        transaction: PaymentTransaction
    }>());

export const deletePaymentTransactionSuccessAction = createAction(
    DELETE_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deletePaymentTransactionErrorAction = createAction(
    DELETE_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());


// documents
export const findPaymentDocumentsAction = createAction(
    FIND_PAYMENT_DOCUMENTS,
    props<Payment>());

export const findPaymentDocumentsSuccessAction = createAction(
    FIND_PAYMENT_DOCUMENTS_SUCCESS,
    props<{ documents: PaymentDocument[] }>());

export const findPaymentDocumentsErrorAction = createAction(
    FIND_PAYMENT_DOCUMENTS_ERROR,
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
