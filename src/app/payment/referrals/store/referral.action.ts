import {createAction, props} from '@ngrx/store';
import {
    Referral,
    ReferralRecordSummary,
    ReferralRecordSummaryResult,
    ReferralResult,
    ReferralTaskSummary,
    ReferralTaskSummaryResult
} from '@app/shared/models/referral.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ReferralTaskStarter} from "@app/shared/models/referral-task-starter.model";
import {ReferralRecipient} from "@app/shared/models/referral-recipient.model";
import {ReferralRecipientTransaction} from "@app/shared/models/referral-recipient-transaction.model";

export const FIND_ASSIGNED_REFERRALS = '[Referral] Find Assigned Referrals';
export const FIND_ASSIGNED_REFERRALS_SUCCESS = '[Referral] Find Assigned Referrals Success';
export const FIND_ASSIGNED_REFERRALS_ERROR = '[Referral] Find Assigned Referrals Error';
export const FIND_POOLED_REFERRALS = '[Referral] Find Pooled Referrals';
export const FIND_POOLED_REFERRALS_SUCCESS = '[Referral] Find Pooled Referrals Success';
export const FIND_POOLED_REFERRALS_ERROR = '[Referral] Find Pooled Referrals Error';

export const FIND_RECORD_REFERRALS = '[Referral] Find Archived Referrals';
export const FIND_RECORD_REFERRALS_SUCCESS = '[Referral] Find Archived Referrals Success';
export const FIND_RECORD_REFERRALS_ERROR = '[Referral] Find Archived Referrals Error';

export const FIND_ARCHIVED_REFERRALS = '[Referral] Find Archived Referrals';
export const FIND_ARCHIVED_REFERRALS_SUCCESS = '[Referral] Find Archived Referrals Success';
export const FIND_ARCHIVED_REFERRALS_ERROR = '[Referral] Find Archived Referrals Error';

export const COUNT_ASSIGNED_REFERRAL = '[Referral] Count Assigned Referrals';
export const COUNT_ASSIGNED_REFERRAL_SUCCESS = '[Referral] Count Assigned Referrals Success';
export const COUNT_ASSIGNED_REFERRAL_ERROR = '[Referral] Count Assigned Referrals Error';
export const COUNT_POOLED_REFERRAL = '[Referral] Count Pooled Referrals';
export const COUNT_POOLED_REFERRAL_SUCCESS = '[Referral] Count Pooled Referrals Success';
export const COUNT_POOLED_REFERRAL_ERROR = '[Referral] Count Pooled Referrals Error';

export const FIND_REFERRAL_TASK_BY_TASK_ID = '[Referral] Find Referral Task By Task Id';
export const FIND_REFERRAL_TASK_BY_TASK_ID_SUCCESS = '[Referral] Find Referral Task By Task Id Success';
export const FIND_REFERRAL_TASK_BY_TASK_ID_ERROR = '[Referral] Find Referral Task By Task Id Error';
export const FIND_REFERRAL_RECORD_BY_RECORD_ID = '[Referral] Find Referral Record By Record Id';
export const FIND_REFERRAL_RECORD_BY_RECORD_ID_SUCCESS = '[Referral] Find Referral Record By Record Id Success';
export const FIND_REFERRAL_RECORD_BY_RECORD_ID_ERROR = '[Referral] Find Referral Record By Record Id Error';
export const START_REFERRAL_TASK = '[Referral] Start Referral Task';
export const START_REFERRAL_TASK_SUCCESS = '[Referral] Start Referral Task Success';
export const START_REFERRAL_TASK_ERROR = '[Referral] Start Referral Task Error';
export const CLAIM_REFERRAL_TASK = '[Referral] Claim Referral Task';
export const CLAIM_REFERRAL_TASK_SUCCESS = '[Referral] Claim Referral Task Success';
export const RELEASE_REFERRAL_TASK = '[Referral] Release Referral Task';
export const RELEASE_REFERRAL_TASK_SUCCESS = '[Referral] Release Referral Task Success';
export const COMPLETE_REFERRAL_TASK = '[Referral] Complete Referral Task';
export const COMPLETE_AND_PRINT_REFERRAL_TASK = '[Referral] Complete And Print Referral Task';
export const COMPLETE_REFERRAL_TASK_SUCCESS = '[Referral] Complete Referral Task Success';
export const COMPLETE_REFERRAL_TASK_ERROR = '[Referral] Complete Referral Task Error';
export const CANCEL_REFERRAL_TASK = '[Referral] Cancel Referral Task';
export const CANCEL_REFERRAL_TASK_SUCCESS = '[Referral] Cancel Referral Task Success';
export const CANCEL_REFERRAL_TASK_ERROR = '[Referral] Cancel Referral Task Error';
export const REMOVE_REFERRAL_TASK = '[Referral] Remove Referral Task';
export const REMOVE_REFERRAL_TASK_SUCCESS = '[Referral] Remove Referral Task Success';
export const REMOVE_REFERRAL_TASK_ERROR = '[Referral] Remove Referral Task Error';

export const FIND_PAGED_REFERRALS = '[Referral] Find Paged Referrals';
export const FIND_PAGED_REFERRALS_SUCCESS = '[Referral] Find Paged Referrals Success';
export const FIND_PAGED_REFERRALS_ERROR = '[Referral] Find Paged Referrals Error';
export const FIND_REFERRAL_BY_REFERENCE_NO = '[Referral] Find Assigned Referral By Reference No';
export const FIND_REFERRAL_BY_REFERENCE_NO_SUCCESS = '[Referral] Find Assigned Referral By Reference No Success';
export const FIND_REFERRAL_BY_REFERENCE_NO_ERROR = '[Referral] Find Assigned Referral By Reference No Error';
export const UPDATE_REFERRAL = '[Referral] Update Referral';
export const UPDATE_REFERRAL_SUCCESS = '[Referral] Update Referral Success';
export const UPDATE_REFERRAL_ERROR = '[Referral] Update Referral Error';

export const QUERY_REFERRAL_TASK = '[Referral] Query Referral task';
export const QUERY_REFERRAL_TASK_SUCCESS = '[Referral] Query Referral task success';
export const QUERY_REFERRAL_TASK_ERROR = '[Referral] Query Referral task error';
export const NEW_REFERRAL_TASK = '[Referral] New Referral';
export const RELOAD_REFERRAL_PAGE = '[Referral] Reload Referral page';
export const LOAD_REFERRAL = '[Referral] Load Referral';
export const RESET_REFERRAL = '[Referral] Reset Referral';

// recipient
export const FIND_REFERRAL_RECIPIENTS = '[Referral] Find Referral Recipient';
export const FIND_REFERRAL_RECIPIENTS_SUCCESS = '[Referral] Find Referral Recipient  Success';
export const FIND_REFERRAL_RECIPIENTS_ERROR = '[Referral] Find Referral Recipient  Error';
export const ADD_REFERRAL_RECIPIENT = '[Referral] Add Referral Recipient';
export const ADD_REFERRAL_RECIPIENT_SUCCESS = '[Referral] Add Referral Recipient  Success';
export const ADD_REFERRAL_RECIPIENT_ERROR = '[Referral] Add Referral Recipient  Error';
export const UPDATE_REFERRAL_RECIPIENT = '[Referral] Update Referral Recipient';
export const UPDATE_REFERRAL_RECIPIENT_SUCCESS = '[Referral] Update Referral Recipient  Success';
export const UPDATE_REFERRAL_RECIPIENT_ERROR = '[Referral] Update Referral Recipient  Error';
export const DELETE_REFERRAL_RECIPIENT = '[Referral] Delete Referral Recipient';
export const DELETE_REFERRAL_RECIPIENT_SUCCESS = '[Referral] Delete Referral Recipient  Success';
export const DELETE_REFERRAL_RECIPIENT_ERROR = '[Referral] Delete Referral Recipient  Error';
// recipient
export const FIND_REFERRAL_TRANSACTIONS = '[Referral] Find Referral Transaction';
export const FIND_REFERRAL_TRANSACTIONS_SUCCESS = '[Referral] Find Referral Transaction  Success';
export const FIND_REFERRAL_TRANSACTIONS_ERROR = '[Referral] Find Referral Transaction  Error';
export const ADD_REFERRAL_TRANSACTION = '[Referral] Add Referral Transaction';
export const ADD_REFERRAL_TRANSACTION_SUCCESS = '[Referral] Add Referral Transaction  Success';
export const ADD_REFERRAL_TRANSACTION_ERROR = '[Referral] Add Referral Transaction  Error';
export const UPDATE_REFERRAL_TRANSACTION = '[Referral] Update Referral Transaction';
export const UPDATE_REFERRAL_TRANSACTION_SUCCESS = '[Referral] Update Referral Transaction  Success';
export const UPDATE_REFERRAL_TRANSACTION_ERROR = '[Referral] Update Referral Transaction  Error';
export const DELETE_REFERRAL_TRANSACTION = '[Referral] Delete Referral Transaction';
export const DELETE_REFERRAL_TRANSACTION_SUCCESS = '[Referral] Delete Referral Transaction  Success';
export const DELETE_REFERRAL_TRANSACTION_ERROR = '[Referral] Delete Referral Transaction  Error';

export const findReferralByReferenceNoAction = createAction(
    FIND_REFERRAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findReferralByReferenceNoSuccessAction = createAction(
    FIND_REFERRAL_BY_REFERENCE_NO_SUCCESS,
    props<Referral>());

export const findReferralByReferenceNoErrorAction = createAction(
    FIND_REFERRAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordReferralsAction = createAction(
    FIND_RECORD_REFERRALS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordReferralsSuccessAction = createAction(
    FIND_RECORD_REFERRALS_SUCCESS,
    props<ReferralRecordSummaryResult>());

export const findRecordReferralsErrorAction = createAction(
    FIND_RECORD_REFERRALS_ERROR,
    props<ApplicationError>());

export const findAssignedReferralsAction = createAction(
    FIND_ASSIGNED_REFERRALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedReferralsSuccessAction = createAction(
    FIND_ASSIGNED_REFERRALS_SUCCESS,
    props<ReferralTaskSummaryResult>());

export const findAssignedReferralsErrorAction = createAction(
    FIND_ASSIGNED_REFERRALS_ERROR,
    props<ApplicationError>());

export const findPooledReferralsAction = createAction(
    FIND_POOLED_REFERRALS,
    props<{ filter: string, page: number }>());

export const findPooledReferralsSuccessAction = createAction(
    FIND_POOLED_REFERRALS_SUCCESS,
    props<ReferralTaskSummaryResult>());

export const findPooledReferralsErrorAction = createAction(
    FIND_POOLED_REFERRALS_ERROR,
    props<ApplicationError>());

export const findArchivedReferralsAction = createAction(
    FIND_ARCHIVED_REFERRALS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedReferralsSuccessAction = createAction(
    FIND_ARCHIVED_REFERRALS_SUCCESS,
    props<ReferralRecordSummaryResult>());

export const findArchivedReferralsErrorAction = createAction(
    FIND_ARCHIVED_REFERRALS_ERROR,
    props<ApplicationError>());

export const countAssignedReferralAction = createAction(
    COUNT_ASSIGNED_REFERRAL);

export const countAssignedReferralSuccessAction = createAction(
    COUNT_ASSIGNED_REFERRAL_SUCCESS,
    props<{ count: number }>());

export const countAssignedReferralErrorAction = createAction(
    COUNT_ASSIGNED_REFERRAL_ERROR,
    props<ApplicationError>());

export const countPooledReferralAction = createAction(
    COUNT_POOLED_REFERRAL);

export const countPooledReferralSuccessAction = createAction(
    COUNT_POOLED_REFERRAL_SUCCESS,
    props<{ count: number }>());

export const countPooledReferralErrorAction = createAction(
    COUNT_POOLED_REFERRAL_ERROR,
    props<ApplicationError>());

export const findPagedReferralsAction = createAction(
    FIND_PAGED_REFERRALS,
    props<{ filter: string, page: number }>());

export const findPagedReferralsSuccessAction = createAction(
    FIND_PAGED_REFERRALS_SUCCESS,
    props<ReferralResult>());

export const findPagedReferralsErrorAction = createAction(
    FIND_PAGED_REFERRALS_ERROR,
    props<ApplicationError>());

export const findReferralTaskByTaskIdAction = createAction(
    FIND_REFERRAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findReferralTaskByTaskIdSuccessAction = createAction(
    FIND_REFERRAL_TASK_BY_TASK_ID_SUCCESS,
    props<ReferralTaskSummary>());

export const findReferralTaskByTaskIdErrorAction = createAction(
    FIND_REFERRAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findReferralRecordByRecordIdAction = createAction(
    FIND_REFERRAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findReferralRecordByRecordIdSuccessAction = createAction(
    FIND_REFERRAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<ReferralRecordSummary>());

export const findReferralRecordByRecordIdErrorAction = createAction(
    FIND_REFERRAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimReferralTaskAction = createAction(
    CLAIM_REFERRAL_TASK,
    props<{ taskId: string }>());

export const claimReferralTaskSuccessAction = createAction(
    CLAIM_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseReferralTaskAction = createAction(
    RELEASE_REFERRAL_TASK,
    props<{ taskId: string }>());

export const releaseReferralTaskSuccessAction = createAction(
    RELEASE_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeReferralTaskAction = createAction(
    COMPLETE_REFERRAL_TASK,
    props<{ taskId: string }>());

export const completeReferralTaskSuccessAction = createAction(
    COMPLETE_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelReferralTaskAction = createAction(
    CANCEL_REFERRAL_TASK,
    props<ReferralTaskSummary>());

export const cancelReferralTaskSuccessAction = createAction(
    CANCEL_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelReferralTaskErrorAction = createAction(
    CANCEL_REFERRAL_TASK_ERROR,
    props<ApplicationError>());

export const startReferralTaskAction = createAction(
    START_REFERRAL_TASK,
    props<ReferralTaskStarter>());

export const startReferralTaskSuccessAction = createAction(
    START_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startReferralTaskErrorAction = createAction(
    START_REFERRAL_TASK_ERROR,
    props<ApplicationError>());

export const updateReferralAction = createAction(
    UPDATE_REFERRAL,
    props<Referral>());

export const updateReferralSuccessAction = createAction(
    UPDATE_REFERRAL_SUCCESS,
    props<Referral>());

export const updateReferralErrorAction = createAction(
    UPDATE_REFERRAL_ERROR,
    props<ApplicationError>());

export const removeReferralTaskAction = createAction(
    REMOVE_REFERRAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeReferralTaskSuccessAction = createAction(
    REMOVE_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeReferralTaskErrorAction = createAction(
    REMOVE_REFERRAL_TASK_ERROR,
    props<ApplicationError>());

export const queryReferralTaskAction = createAction(
    QUERY_REFERRAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryReferralTaskSuccessAction = createAction(
    QUERY_REFERRAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryReferralTaskErrorAction = createAction(
    QUERY_REFERRAL_TASK_ERROR,
    props<ApplicationError>());

export const newReferralTaskAction = createAction(
    NEW_REFERRAL_TASK);

export const reloadReferralPageAction = createAction(
    RELOAD_REFERRAL_PAGE);

export const loadReferralAction = createAction(
    LOAD_REFERRAL,
    props<Referral>());

export const resetReferralAction = createAction(
    RESET_REFERRAL);

//  recipient

export const findReferralRecipientsAction = createAction(
    FIND_REFERRAL_RECIPIENTS,
    props<Referral>());

export const findReferralRecipientsSuccessAction = createAction(
    FIND_REFERRAL_RECIPIENTS_SUCCESS,
    props<{ recipients: ReferralRecipient[] }>());

export const findReferralRecipientsErrorAction = createAction(
    FIND_REFERRAL_RECIPIENTS_ERROR,
    props<ApplicationError>());

export const addReferralRecipientAction = createAction(
    ADD_REFERRAL_RECIPIENT,
    props<{ referral: Referral, recipient: ReferralRecipient }>());

export const addReferralRecipientSuccessAction = createAction(
    ADD_REFERRAL_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const addReferralRecipientErrorAction = createAction(
    ADD_REFERRAL_RECIPIENT_ERROR,
    props<ApplicationError>());

export const updateReferralRecipientAction = createAction(
    UPDATE_REFERRAL_RECIPIENT,
    props<{ referral: Referral, recipient: ReferralRecipient }>());

export const updateReferralRecipientSuccessAction = createAction(
    UPDATE_REFERRAL_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateReferralRecipientErrorAction = createAction(
    UPDATE_REFERRAL_RECIPIENT_ERROR,
    props<ApplicationError>());

export const deleteReferralRecipientAction = createAction(
    DELETE_REFERRAL_RECIPIENT,
    props<{ referral: Referral, recipient: ReferralRecipient }>());

export const deleteReferralRecipientSuccessAction = createAction(
    DELETE_REFERRAL_RECIPIENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteReferralRecipientErrorAction = createAction(
    DELETE_REFERRAL_RECIPIENT_ERROR,
    props<ApplicationError>());

//  transaction

export const findReferralRecipientTransactionsAction = createAction(
    FIND_REFERRAL_TRANSACTIONS,
    props<{ referral: Referral, recipient: ReferralRecipient }>());

export const findReferralRecipientTransactionsSuccessAction = createAction(
    FIND_REFERRAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: ReferralRecipientTransaction[] }>());

export const findReferralRecipientTransactionsErrorAction = createAction(
    FIND_REFERRAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addReferralRecipientTransactionAction = createAction(
    ADD_REFERRAL_TRANSACTION,
    props<{ referral: Referral, recipient: ReferralRecipient, transaction: ReferralRecipientTransaction }>());

export const addReferralRecipientTransactionSuccessAction = createAction(
    ADD_REFERRAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addReferralRecipientTransactionErrorAction = createAction(
    ADD_REFERRAL_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateReferralRecipientTransactionAction = createAction(
    UPDATE_REFERRAL_TRANSACTION,
    props<{ referral: Referral, recipient: ReferralRecipient, transaction: ReferralRecipientTransaction }>());

export const updateReferralRecipientTransactionSuccessAction = createAction(
    UPDATE_REFERRAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateReferralRecipientTransactionErrorAction = createAction(
    UPDATE_REFERRAL_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteReferralRecipientTransactionAction = createAction(
    DELETE_REFERRAL_TRANSACTION,
    props<{ referral: Referral, recipient: ReferralRecipient, transaction: ReferralRecipientTransaction }>());

export const deleteReferralRecipientTransactionSuccessAction = createAction(
    DELETE_REFERRAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteReferralRecipientTransactionErrorAction = createAction(
    DELETE_REFERRAL_TRANSACTION_ERROR,
    props<ApplicationError>());

