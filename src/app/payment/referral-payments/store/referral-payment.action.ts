import {createAction, props} from '@ngrx/store';
import {
    ReferralPayment,
    ReferralPaymentRecordSummary,
    ReferralPaymentRecordSummaryResult,
    ReferralPaymentResult,
    ReferralPaymentTaskSummary,
    ReferralPaymentTaskSummaryResult
} from '@app/shared/models/referral-payment.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ReferralPaymentTaskStarter} from "@app/shared/models/referral-payment-task-starter.model";
import {ReferralPaymentRecipient} from "@app/shared/models/referral-payment-recipient.model";
import {ReferralPaymentRecipientTransaction} from "@app/shared/models/referral-payment-recipient-transaction.model";

export const FIND_ASSIGNED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Assigned ReferralPayments';
export const FIND_ASSIGNED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Assigned ReferralPayments Success';
export const FIND_ASSIGNED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Assigned ReferralPayments Error';
export const FIND_POOLED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Pooled ReferralPayments';
export const FIND_POOLED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Pooled ReferralPayments Success';
export const FIND_POOLED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Pooled ReferralPayments Error';

export const FIND_RECORD_REFERRAL_PAYMENTS = '[ReferralPayment] Find Archived ReferralPayments';
export const FIND_RECORD_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Archived ReferralPayments Success';
export const FIND_RECORD_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Archived ReferralPayments Error';

export const FIND_ARCHIVED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Archived ReferralPayments';
export const FIND_ARCHIVED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Archived ReferralPayments Success';
export const FIND_ARCHIVED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Archived ReferralPayments Error';

export const COUNT_ASSIGNED_REFERRAL_PAYMENT = '[ReferralPayment] Count Assigned ReferralPayments';
export const COUNT_ASSIGNED_REFERRAL_PAYMENT_SUCCESS = '[ReferralPayment] Count Assigned ReferralPayments Success';
export const COUNT_ASSIGNED_REFERRAL_PAYMENT_ERROR = '[ReferralPayment] Count Assigned ReferralPayments Error';
export const COUNT_POOLED_REFERRAL_PAYMENT = '[ReferralPayment] Count Pooled ReferralPayments';
export const COUNT_POOLED_REFERRAL_PAYMENT_SUCCESS = '[ReferralPayment] Count Pooled ReferralPayments Success';
export const COUNT_POOLED_REFERRAL_PAYMENT_ERROR = '[ReferralPayment] Count Pooled ReferralPayments Error';

export const FIND_REFERRAL_PAYMENT_TASK_BY_TASK_ID = '[ReferralPayment] Find ReferralPayment Task By Task Id';
export const FIND_REFERRAL_PAYMENT_TASK_BY_TASK_ID_SUCCESS = '[ReferralPayment] Find ReferralPayment Task By Task Id Success';
export const FIND_REFERRAL_PAYMENT_TASK_BY_TASK_ID_ERROR = '[ReferralPayment] Find ReferralPayment Task By Task Id Error';
export const FIND_REFERRAL_PAYMENT_RECORD_BY_RECORD_ID = '[ReferralPayment] Find ReferralPayment Record By Record Id';
export const FIND_REFERRAL_PAYMENT_RECORD_BY_RECORD_ID_SUCCESS = '[ReferralPayment] Find ReferralPayment Record By Record Id Success';
export const FIND_REFERRAL_PAYMENT_RECORD_BY_RECORD_ID_ERROR = '[ReferralPayment] Find ReferralPayment Record By Record Id Error';
export const START_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Start ReferralPayment Task';
export const START_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Start ReferralPayment Task Success';
export const START_REFERRAL_PAYMENT_TASK_ERROR = '[ReferralPayment] Start ReferralPayment Task Error';
export const CLAIM_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Claim ReferralPayment Task';
export const CLAIM_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Claim ReferralPayment Task Success';
export const RELEASE_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Release ReferralPayment Task';
export const RELEASE_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Release ReferralPayment Task Success';
export const COMPLETE_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Complete ReferralPayment Task';
export const COMPLETE_AND_PRINT_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Complete And Print ReferralPayment Task';
export const COMPLETE_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Complete ReferralPayment Task Success';
export const COMPLETE_REFERRAL_PAYMENT_TASK_ERROR = '[ReferralPayment] Complete ReferralPayment Task Error';
export const CANCEL_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Cancel ReferralPayment Task';
export const CANCEL_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Cancel ReferralPayment Task Success';
export const CANCEL_REFERRAL_PAYMENT_TASK_ERROR = '[ReferralPayment] Cancel ReferralPayment Task Error';
export const REMOVE_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Remove ReferralPayment Task';
export const REMOVE_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Remove ReferralPayment Task Success';
export const REMOVE_REFERRAL_PAYMENT_TASK_ERROR = '[ReferralPayment] Remove ReferralPayment Task Error';

export const FIND_PAGED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Paged ReferralPayments';
export const FIND_PAGED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Paged ReferralPayments Success';
export const FIND_PAGED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Paged ReferralPayments Error';
export const FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO = '[ReferralPayment] Find Assigned ReferralPayment By Reference No';
export const FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO_SUCCESS = '[ReferralPayment] Find Assigned ReferralPayment By Reference No Success';
export const FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO_ERROR = '[ReferralPayment] Find Assigned ReferralPayment By Reference No Error';
export const UPDATE_REFERRAL_PAYMENT = '[ReferralPayment] Update ReferralPayment';
export const UPDATE_REFERRAL_PAYMENT_SUCCESS = '[ReferralPayment] Update ReferralPayment Success';
export const UPDATE_REFERRAL_PAYMENT_ERROR = '[ReferralPayment] Update ReferralPayment Error';

export const QUERY_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Query ReferralPayment task';
export const QUERY_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Query ReferralPayment task success';
export const QUERY_REFERRAL_PAYMENT_TASK_ERROR = '[ReferralPayment] Query ReferralPayment task error';
export const NEW_REFERRAL_PAYMENT_TASK = '[ReferralPayment] New ReferralPayment';
export const RELOAD_REFERRAL_PAYMENT_PAGE = '[ReferralPayment] Reload ReferralPayment page';
export const LOAD_REFERRAL_PAYMENT = '[ReferralPayment] Load ReferralPayment';
export const RESET_REFERRAL_PAYMENT = '[ReferralPayment] Reset ReferralPayment';

// recipient
export const FIND_REFERRAL_PAYMENT_RECIPIENTS = '[ReferralPayment] Find ReferralPayment Recipient';
export const FIND_REFERRAL_PAYMENT_RECIPIENTS_SUCCESS = '[ReferralPayment] Find ReferralPayment Recipient  Success';
export const FIND_REFERRAL_PAYMENT_RECIPIENTS_ERROR = '[ReferralPayment] Find ReferralPayment Recipient  Error';
export const ADD_REFERRAL_PAYMENT_RECIPIENT = '[ReferralPayment] Add ReferralPayment Recipient';
export const ADD_REFERRAL_PAYMENT_RECIPIENT_SUCCESS = '[ReferralPayment] Add ReferralPayment Recipient  Success';
export const ADD_REFERRAL_PAYMENT_RECIPIENT_ERROR = '[ReferralPayment] Add ReferralPayment Recipient  Error';
export const UPDATE_REFERRAL_PAYMENT_RECIPIENT = '[ReferralPayment] Update ReferralPayment Recipient';
export const UPDATE_REFERRAL_PAYMENT_RECIPIENT_SUCCESS = '[ReferralPayment] Update ReferralPayment Recipient  Success';
export const UPDATE_REFERRAL_PAYMENT_RECIPIENT_ERROR = '[ReferralPayment] Update ReferralPayment Recipient  Error';
export const DELETE_REFERRAL_PAYMENT_RECIPIENT = '[ReferralPayment] Delete ReferralPayment Recipient';
export const DELETE_REFERRAL_PAYMENT_RECIPIENT_SUCCESS = '[ReferralPayment] Delete ReferralPayment Recipient  Success';
export const DELETE_REFERRAL_PAYMENT_RECIPIENT_ERROR = '[ReferralPayment] Delete ReferralPayment Recipient  Error';
// recipient
export const FIND_REFERRAL_PAYMENT_TRANSACTIONS = '[ReferralPayment] Find ReferralPayment Transaction';
export const FIND_REFERRAL_PAYMENT_TRANSACTIONS_SUCCESS = '[ReferralPayment] Find ReferralPayment Transaction  Success';
export const FIND_REFERRAL_PAYMENT_TRANSACTIONS_ERROR = '[ReferralPayment] Find ReferralPayment Transaction  Error';
export const ADD_REFERRAL_PAYMENT_TRANSACTION = '[ReferralPayment] Add ReferralPayment Transaction';
export const ADD_REFERRAL_PAYMENT_TRANSACTION_SUCCESS = '[ReferralPayment] Add ReferralPayment Transaction  Success';
export const ADD_REFERRAL_PAYMENT_TRANSACTION_ERROR = '[ReferralPayment] Add ReferralPayment Transaction  Error';
export const UPDATE_REFERRAL_PAYMENT_TRANSACTION = '[ReferralPayment] Update ReferralPayment Transaction';
export const UPDATE_REFERRAL_PAYMENT_TRANSACTION_SUCCESS = '[ReferralPayment] Update ReferralPayment Transaction  Success';
export const UPDATE_REFERRAL_PAYMENT_TRANSACTION_ERROR = '[ReferralPayment] Update ReferralPayment Transaction  Error';
export const DELETE_REFERRAL_PAYMENT_TRANSACTION = '[ReferralPayment] Delete ReferralPayment Transaction';
export const DELETE_REFERRAL_PAYMENT_TRANSACTION_SUCCESS = '[ReferralPayment] Delete ReferralPayment Transaction  Success';
export const DELETE_REFERRAL_PAYMENT_TRANSACTION_ERROR = '[ReferralPayment] Delete ReferralPayment Transaction  Error';

export const findReferralPaymentByReferenceNoAction = createAction(
    FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findReferralPaymentByReferenceNoSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO_SUCCESS,
    props<ReferralPayment>());

export const findReferralPaymentByReferenceNoErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordReferralPaymentsAction = createAction(
    FIND_RECORD_REFERRAL_PAYMENTS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordReferralPaymentsSuccessAction = createAction(
    FIND_RECORD_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentRecordSummaryResult>());

export const findRecordReferralPaymentsErrorAction = createAction(
    FIND_RECORD_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findAssignedReferralPaymentsAction = createAction(
    FIND_ASSIGNED_REFERRAL_PAYMENTS,
    props<{ filter?: string, page?: number }>());

export const findAssignedReferralPaymentsSuccessAction = createAction(
    FIND_ASSIGNED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentTaskSummaryResult>());

export const findAssignedReferralPaymentsErrorAction = createAction(
    FIND_ASSIGNED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findPooledReferralPaymentsAction = createAction(
    FIND_POOLED_REFERRAL_PAYMENTS,
    props<{ filter: string, page: number }>());

export const findPooledReferralPaymentsSuccessAction = createAction(
    FIND_POOLED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentTaskSummaryResult>());

export const findPooledReferralPaymentsErrorAction = createAction(
    FIND_POOLED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findArchivedReferralPaymentsAction = createAction(
    FIND_ARCHIVED_REFERRAL_PAYMENTS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedReferralPaymentsSuccessAction = createAction(
    FIND_ARCHIVED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentRecordSummaryResult>());

export const findArchivedReferralPaymentsErrorAction = createAction(
    FIND_ARCHIVED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const countAssignedReferralPaymentAction = createAction(
    COUNT_ASSIGNED_REFERRAL_PAYMENT);

export const countAssignedReferralPaymentSuccessAction = createAction(
    COUNT_ASSIGNED_REFERRAL_PAYMENT_SUCCESS,
    props<{ count: number }>());

export const countAssignedReferralPaymentErrorAction = createAction(
    COUNT_ASSIGNED_REFERRAL_PAYMENT_ERROR,
    props<ApplicationError>());

export const countPooledReferralPaymentAction = createAction(
    COUNT_POOLED_REFERRAL_PAYMENT);

export const countPooledReferralPaymentSuccessAction = createAction(
    COUNT_POOLED_REFERRAL_PAYMENT_SUCCESS,
    props<{ count: number }>());

export const countPooledReferralPaymentErrorAction = createAction(
    COUNT_POOLED_REFERRAL_PAYMENT_ERROR,
    props<ApplicationError>());

export const findPagedReferralPaymentsAction = createAction(
    FIND_PAGED_REFERRAL_PAYMENTS,
    props<{ filter: string, page: number }>());

export const findPagedReferralPaymentsSuccessAction = createAction(
    FIND_PAGED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentResult>());

export const findPagedReferralPaymentsErrorAction = createAction(
    FIND_PAGED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findReferralPaymentTaskByTaskIdAction = createAction(
    FIND_REFERRAL_PAYMENT_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findReferralPaymentTaskByTaskIdSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_TASK_BY_TASK_ID_SUCCESS,
    props<ReferralPaymentTaskSummary>());

export const findReferralPaymentTaskByTaskIdErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findReferralPaymentRecordByRecordIdAction = createAction(
    FIND_REFERRAL_PAYMENT_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findReferralPaymentRecordByRecordIdSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_RECORD_BY_RECORD_ID_SUCCESS,
    props<ReferralPaymentRecordSummary>());

export const findReferralPaymentRecordByRecordIdErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimReferralPaymentTaskAction = createAction(
    CLAIM_REFERRAL_PAYMENT_TASK,
    props<{ taskId: string }>());

export const claimReferralPaymentTaskSuccessAction = createAction(
    CLAIM_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseReferralPaymentTaskAction = createAction(
    RELEASE_REFERRAL_PAYMENT_TASK,
    props<{ taskId: string }>());

export const releaseReferralPaymentTaskSuccessAction = createAction(
    RELEASE_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeReferralPaymentTaskAction = createAction(
    COMPLETE_REFERRAL_PAYMENT_TASK,
    props<{ taskId: string }>());

export const completeReferralPaymentTaskSuccessAction = createAction(
    COMPLETE_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelReferralPaymentTaskAction = createAction(
    CANCEL_REFERRAL_PAYMENT_TASK,
    props<ReferralPaymentTaskSummary>());

export const cancelReferralPaymentTaskSuccessAction = createAction(
    CANCEL_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelReferralPaymentTaskErrorAction = createAction(
    CANCEL_REFERRAL_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const startReferralPaymentTaskAction = createAction(
    START_REFERRAL_PAYMENT_TASK,
    props<ReferralPaymentTaskStarter>());

export const startReferralPaymentTaskSuccessAction = createAction(
    START_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startReferralPaymentTaskErrorAction = createAction(
    START_REFERRAL_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const updateReferralPaymentAction = createAction(
    UPDATE_REFERRAL_PAYMENT,
    props<ReferralPayment>());

export const updateReferralPaymentSuccessAction = createAction(
    UPDATE_REFERRAL_PAYMENT_SUCCESS,
    props<ReferralPayment>());

export const updateReferralPaymentErrorAction = createAction(
    UPDATE_REFERRAL_PAYMENT_ERROR,
    props<ApplicationError>());

export const removeReferralPaymentTaskAction = createAction(
    REMOVE_REFERRAL_PAYMENT_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeReferralPaymentTaskSuccessAction = createAction(
    REMOVE_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeReferralPaymentTaskErrorAction = createAction(
    REMOVE_REFERRAL_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const queryReferralPaymentTaskAction = createAction(
    QUERY_REFERRAL_PAYMENT_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryReferralPaymentTaskSuccessAction = createAction(
    QUERY_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryReferralPaymentTaskErrorAction = createAction(
    QUERY_REFERRAL_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const newReferralPaymentTaskAction = createAction(
    NEW_REFERRAL_PAYMENT_TASK);

export const reloadReferralPaymentPageAction = createAction(
    RELOAD_REFERRAL_PAYMENT_PAGE);

export const loadReferralPaymentAction = createAction(
    LOAD_REFERRAL_PAYMENT,
    props<ReferralPayment>());

export const resetReferralPaymentAction = createAction(
    RESET_REFERRAL_PAYMENT);

//  recipient

export const findReferralPaymentRecipientsAction = createAction(
    FIND_REFERRAL_PAYMENT_RECIPIENTS,
    props<ReferralPayment>());

export const findReferralPaymentRecipientsSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_RECIPIENTS_SUCCESS,
    props<{ recipients: ReferralPaymentRecipient[] }>());

export const findReferralPaymentRecipientsErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_RECIPIENTS_ERROR,
    props<ApplicationError>());

export const addReferralPaymentRecipientAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const addReferralPaymentRecipientSuccessAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const addReferralPaymentRecipientErrorAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_ERROR,
    props<ApplicationError>());

export const updateReferralPaymentRecipientAction = createAction(
    UPDATE_REFERRAL_PAYMENT_RECIPIENT,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const updateReferralPaymentRecipientSuccessAction = createAction(
    UPDATE_REFERRAL_PAYMENT_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateReferralPaymentRecipientErrorAction = createAction(
    UPDATE_REFERRAL_PAYMENT_RECIPIENT_ERROR,
    props<ApplicationError>());

export const deleteReferralPaymentRecipientAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const deleteReferralPaymentRecipientSuccessAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteReferralPaymentRecipientErrorAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_ERROR,
    props<ApplicationError>());

//  transaction

export const findReferralPaymentRecipientTransactionsAction = createAction(
    FIND_REFERRAL_PAYMENT_TRANSACTIONS,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const findReferralPaymentRecipientTransactionsSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_TRANSACTIONS_SUCCESS,
    props<{ transactions: ReferralPaymentRecipientTransaction[] }>());

export const findReferralPaymentRecipientTransactionsErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addReferralPaymentRecipientTransactionAction = createAction(
    ADD_REFERRAL_PAYMENT_TRANSACTION,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient, transaction: ReferralPaymentRecipientTransaction }>());

export const addReferralPaymentRecipientTransactionSuccessAction = createAction(
    ADD_REFERRAL_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addReferralPaymentRecipientTransactionErrorAction = createAction(
    ADD_REFERRAL_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateReferralPaymentRecipientTransactionAction = createAction(
    UPDATE_REFERRAL_PAYMENT_TRANSACTION,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient, transaction: ReferralPaymentRecipientTransaction }>());

export const updateReferralPaymentRecipientTransactionSuccessAction = createAction(
    UPDATE_REFERRAL_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateReferralPaymentRecipientTransactionErrorAction = createAction(
    UPDATE_REFERRAL_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteReferralPaymentRecipientTransactionAction = createAction(
    DELETE_REFERRAL_PAYMENT_TRANSACTION,
    props<{ referralPayment: ReferralPayment, recipient: ReferralPaymentRecipient, transaction: ReferralPaymentRecipientTransaction }>());

export const deleteReferralPaymentRecipientTransactionSuccessAction = createAction(
    DELETE_REFERRAL_PAYMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteReferralPaymentRecipientTransactionErrorAction = createAction(
    DELETE_REFERRAL_PAYMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

