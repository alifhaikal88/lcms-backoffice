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
import {TaskCount} from "@app/shared/models/task-count.model";
import {ReferralPaymentRecipientEntry} from "@app/shared/models/referral-payment-recipient-entry.model";
import {Payment} from "@app/shared/models/payment.model";
import {PaymentTransaction} from "@app/shared/models/payment-transaction.model";
import {PaymentDocument} from "@app/shared/models/payment-document.model";

export const FIND_ASSIGNED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Assigned ReferralPayments';
export const FIND_ASSIGNED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Assigned ReferralPayments Success';
export const FIND_ASSIGNED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Assigned ReferralPayments Error';
export const FIND_POOLED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Pooled ReferralPayments';
export const FIND_POOLED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Pooled ReferralPayments Success';
export const FIND_POOLED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Pooled ReferralPayments Error';
export const FIND_ARCHIVED_REFERRAL_PAYMENTS = '[ReferralPayment] Find Archived ReferralPayments';
export const FIND_ARCHIVED_REFERRAL_PAYMENTS_SUCCESS = '[ReferralPayment] Find Archived ReferralPayments Success';
export const FIND_ARCHIVED_REFERRAL_PAYMENTS_ERROR = '[ReferralPayment] Find Archived ReferralPayments Error';
export const COUNT_REFERRAL_PAYMENT_TASK = '[ReferralPayment] Count  ReferralPayments Task';
export const COUNT_REFERRAL_PAYMENT_TASK_SUCCESS = '[ReferralPayment] Count  ReferralPayments TaskSuccess';
export const COUNT_REFERRAL_PAYMENT_TASK_ERROR = '[ReferralPayment] Count  ReferralPayments TaskError';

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
export const RELOAD_REFERRAL_PAYMENT_PAGE = '[ReferralPayment] Reload ReferralPayment page';
export const LOAD_REFERRAL_PAYMENT = '[ReferralPayment] Load ReferralPayment';
export const RESET_REFERRAL_PAYMENT = '[ReferralPayment] Reset ReferralPayment';

// related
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
export const FIND_REFERRAL_PAYMENT_RECIPIENT_ENTRIES = '[ReferralPayment] Find ReferralPayment Recipient_Entries';
export const FIND_REFERRAL_PAYMENT_RECIPIENT_ENTRIES_SUCCESS = '[ReferralPayment] Find ReferralPayment Recipient_Entries  Success';
export const FIND_REFERRAL_PAYMENT_RECIPIENT_ENTRIES_ERROR = '[ReferralPayment] Find ReferralPayment Recipient_Entries  Error';
export const ADD_REFERRAL_PAYMENT_RECIPIENT_ENTRY = '[ReferralPayment] Add ReferralPayment Recipient_Entry';
export const ADD_REFERRAL_PAYMENT_RECIPIENT_ENTRY_SUCCESS = '[ReferralPayment] Add ReferralPayment Recipient_Entry  Success';
export const ADD_REFERRAL_PAYMENT_RECIPIENT_ENTRY_ERROR = '[ReferralPayment] Add ReferralPayment Recipient_Entry  Error';
export const DELETE_REFERRAL_PAYMENT_RECIPIENT_ENTRY = '[ReferralPayment] Delete ReferralPayment Recipient_Entry';
export const DELETE_REFERRAL_PAYMENT_RECIPIENT_ENTRY_SUCCESS = '[ReferralPayment] Delete ReferralPayment Recipient_Entry  Success';
export const DELETE_REFERRAL_PAYMENT_RECIPIENT_ENTRY_ERROR = '[ReferralPayment] Delete ReferralPayment Recipient_Entry  Error';

// transactions
export const FIND_PAYMENT_TRANSACTIONS = '[ReferralPayment] Find Payment Transactions';
export const FIND_PAYMENT_TRANSACTIONS_SUCCESS = '[ReferralPayment] Find Payment TransactionsSuccess';
export const FIND_PAYMENT_TRANSACTIONS_ERROR = '[ReferralPayment] Find Payment Transactions Error';
export const ADD_PAYMENT_TRANSACTION = '[ReferralPayment] Add Payment Transaction';
export const ADD_PAYMENT_TRANSACTION_SUCCESS = '[ReferralPayment] Add Payment Transaction Success';
export const ADD_PAYMENT_TRANSACTION_ERROR = '[ReferralPayment] Add Payment Transaction Error';
export const UPDATE_PAYMENT_TRANSACTION = '[ReferralPayment] Update Payment Transaction';
export const UPDATE_PAYMENT_TRANSACTION_SUCCESS = '[ReferralPayment] Update Payment Transaction Success';
export const UPDATE_PAYMENT_TRANSACTION_ERROR = '[ReferralPayment] Update Payment Transaction Error';
export const DELETE_PAYMENT_TRANSACTION = '[ReferralPayment] Delete Payment Transaction';
export const DELETE_PAYMENT_TRANSACTION_SUCCESS = '[ReferralPayment] Delete Payment Transaction Success';
export const DELETE_PAYMENT_TRANSACTION_ERROR = '[ReferralPayment] Delete Payment Transaction Error';

// documents
export const FIND_PAYMENT_DOCUMENTS = '[ReferralPayment] Find  Payment Doc';
export const FIND_PAYMENT_DOCUMENTS_SUCCESS = '[ReferralPayment] Find  Payment Doc By Id Success';
export const FIND_PAYMENT_DOCUMENTS_ERROR = '[ReferralPayment] Find  Payment Doc By Id Error';
// todo: add, delete

export const findReferralPaymentByReferenceNoAction = createAction(
    FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findReferralPaymentByReferenceNoSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO_SUCCESS,
    props<ReferralPayment>());

export const findReferralPaymentByReferenceNoErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedReferralPaymentsAction = createAction(
    FIND_ASSIGNED_REFERRAL_PAYMENTS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedReferralPaymentsSuccessAction = createAction(
    FIND_ASSIGNED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentTaskSummaryResult>());

export const findAssignedReferralPaymentsErrorAction = createAction(
    FIND_ASSIGNED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findPooledReferralPaymentsAction = createAction(
    FIND_POOLED_REFERRAL_PAYMENTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledReferralPaymentsSuccessAction = createAction(
    FIND_POOLED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentTaskSummaryResult>());

export const findPooledReferralPaymentsErrorAction = createAction(
    FIND_POOLED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const findArchivedReferralPaymentsAction = createAction(
    FIND_ARCHIVED_REFERRAL_PAYMENTS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number }>());

export const findArchivedReferralPaymentsSuccessAction = createAction(
    FIND_ARCHIVED_REFERRAL_PAYMENTS_SUCCESS,
    props<ReferralPaymentRecordSummaryResult>());

export const findArchivedReferralPaymentsErrorAction = createAction(
    FIND_ARCHIVED_REFERRAL_PAYMENTS_ERROR,
    props<ApplicationError>());

export const countReferralPaymentTaskAction = createAction(
    COUNT_REFERRAL_PAYMENT_TASK);

export const countReferralPaymentTaskSuccessAction = createAction(
    COUNT_REFERRAL_PAYMENT_TASK_SUCCESS,
    props<TaskCount>());

export const countReferralPaymentErrorAction = createAction(
    COUNT_REFERRAL_PAYMENT_TASK_ERROR,
    props<ApplicationError>());

export const findPagedReferralPaymentsAction = createAction(
    FIND_PAGED_REFERRAL_PAYMENTS,
    props<{ filter: string, limit: number, page: number }>());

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

export const reloadReferralPaymentPageAction = createAction(
    RELOAD_REFERRAL_PAYMENT_PAGE);

export const loadReferralPaymentAction = createAction(
    LOAD_REFERRAL_PAYMENT,
    props<ReferralPayment>());

export const resetReferralPaymentAction = createAction(
    RESET_REFERRAL_PAYMENT);


// related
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
    props<{ payment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const addReferralPaymentRecipientSuccessAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const addReferralPaymentRecipientErrorAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_ERROR,
    props<ApplicationError>());

export const updateReferralPaymentRecipientAction = createAction(
    UPDATE_REFERRAL_PAYMENT_RECIPIENT,
    props<{ payment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const updateReferralPaymentRecipientSuccessAction = createAction(
    UPDATE_REFERRAL_PAYMENT_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateReferralPaymentRecipientErrorAction = createAction(
    UPDATE_REFERRAL_PAYMENT_RECIPIENT_ERROR,
    props<ApplicationError>());

export const deleteReferralPaymentRecipientAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT,
    props<{ payment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const deleteReferralPaymentRecipientSuccessAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteReferralPaymentRecipientErrorAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_ERROR,
    props<ApplicationError>());
export const findReferralPaymentRecipientEntryEntriesAction = createAction(
    FIND_REFERRAL_PAYMENT_RECIPIENT_ENTRIES,
    props<{ payment: ReferralPayment, recipient: ReferralPaymentRecipient }>());

export const findReferralPaymentRecipientEntryEntriesSuccessAction = createAction(
    FIND_REFERRAL_PAYMENT_RECIPIENT_ENTRIES_SUCCESS,
    props<{ entries: ReferralPaymentRecipientEntry[] }>());

export const findReferralPaymentRecipientEntriesErrorAction = createAction(
    FIND_REFERRAL_PAYMENT_RECIPIENT_ENTRIES_ERROR,
    props<ApplicationError>());

export const addReferralPaymentRecipientEntryAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_ENTRY,
    props<{ payment: ReferralPayment, recipient: ReferralPaymentRecipient, entry: ReferralPaymentRecipientEntry }>());

export const addReferralPaymentRecipientEntrySuccessAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const addReferralPaymentRecipientEntryErrorAction = createAction(
    ADD_REFERRAL_PAYMENT_RECIPIENT_ENTRY_ERROR,
    props<ApplicationError>());

export const deleteReferralPaymentRecipientEntryAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_ENTRY,
    props<{ payment: ReferralPayment, recipient: ReferralPaymentRecipient, entry: ReferralPaymentRecipientEntry }>());

export const deleteReferralPaymentRecipientEntrySuccessAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const deleteReferralPaymentRecipientEntryErrorAction = createAction(
    DELETE_REFERRAL_PAYMENT_RECIPIENT_ENTRY_ERROR,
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
