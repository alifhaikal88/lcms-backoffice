import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {JournalTransactionQueue, JournalTransactionQueueResult} from "@app/shared/models/journal-transaction-queue.model";

export const FIND_PAGED_JOURNAL_TRANSACTION_QUEUES = '[JournalTransactionQueue] Find Paged Email Notification Queue';
export const FIND_PAGED_JOURNAL_TRANSACTION_QUEUES_SUCCESS = '[JournalTransactionQueue] Find Paged Email Notification Queue Success';
export const FIND_PAGED_JOURNAL_TRANSACTION_QUEUES_ERROR = '[JournalTransactionQueue] Find Paged Email Notification Queue Error';
export const FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID = '[JournalTransactionQueue] Find Email Notification Queue By UUID';
export const FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID_SUCCESS = '[JournalTransactionQueue] Find Email Notification Queue By UUID Success';
export const FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID_ERROR = '[JournalTransactionQueue] Find Email Notification Queue By UUID Error';
export const SAVE_JOURNAL_TRANSACTION_QUEUE = '[JournalTransactionQueue] Save Email Notification Queue';
export const SAVE_JOURNAL_TRANSACTION_QUEUE_SUCCESS = '[JournalTransactionQueue] Save Email Notification Queue Success';
export const SAVE_JOURNAL_TRANSACTION_QUEUE_ERROR = '[JournalTransactionQueue] Save Email Notification Queue Error';
export const UPDATE_JOURNAL_TRANSACTION_QUEUE = '[JournalTransactionQueue] Update Email Notification Queue';
export const UPDATE_JOURNAL_TRANSACTION_QUEUE_SUCCESS = '[JournalTransactionQueue] Update Email Notification Queue Success';
export const UPDATE_JOURNAL_TRANSACTION_QUEUE_ERROR = '[JournalTransactionQueue] Update Email Notification Queue Error';
export const REMOVE_JOURNAL_TRANSACTION_QUEUE = '[JournalTransactionQueue] Remove Email Notification Queue';
export const REMOVE_JOURNAL_TRANSACTION_QUEUE_SUCCESS = '[JournalTransactionQueue] Remove Email Notification Queue Success';
export const REMOVE_JOURNAL_TRANSACTION_QUEUE_ERROR = '[JournalTransactionQueue] Remove Email Notification Queue Error';


export const findPagedJournalTransactionQueuesAction = createAction(
    FIND_PAGED_JOURNAL_TRANSACTION_QUEUES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedJournalTransactionQueuesSuccessAction = createAction(
    FIND_PAGED_JOURNAL_TRANSACTION_QUEUES_SUCCESS,
    props<JournalTransactionQueueResult>());

export const findPagedJournalTransactionQueuesErrorAction = createAction(
    FIND_PAGED_JOURNAL_TRANSACTION_QUEUES_ERROR,
    props<ApplicationError>());


export const findJournalTransactionQueueByUuidAction = createAction(
    FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID,
    props<{ uuid: string }>());

export const findJournalTransactionQueueByUuidSuccessAction = createAction(
    FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID_SUCCESS,
    props<JournalTransactionQueue>());

export const findJournalTransactionQueueByUuidErrorAction = createAction(
    FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID_ERROR,
    props<ApplicationError>());

export const saveJournalTransactionQueueAction = createAction(
    SAVE_JOURNAL_TRANSACTION_QUEUE,
    props<JournalTransactionQueue>());

export const saveJournalTransactionQueueSuccessAction = createAction(
    SAVE_JOURNAL_TRANSACTION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const saveJournalTransactionQueueErrorAction = createAction(
    SAVE_JOURNAL_TRANSACTION_QUEUE_ERROR,
    props<ApplicationError>());

export const updateJournalTransactionQueueAction = createAction(
    UPDATE_JOURNAL_TRANSACTION_QUEUE,
    props<JournalTransactionQueue>());

export const updateJournalTransactionQueueSuccessAction = createAction(
    UPDATE_JOURNAL_TRANSACTION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const updateJournalTransactionQueueErrorAction = createAction(
    UPDATE_JOURNAL_TRANSACTION_QUEUE_ERROR,
    props<ApplicationError>());

export const removeJournalTransactionQueueAction = createAction(
    REMOVE_JOURNAL_TRANSACTION_QUEUE,
    props<JournalTransactionQueue>());

export const removeJournalTransactionQueueSuccessAction = createAction(
    REMOVE_JOURNAL_TRANSACTION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const removeJournalTransactionQueueErrorAction = createAction(
    REMOVE_JOURNAL_TRANSACTION_QUEUE_ERROR,
    props<ApplicationError>());

