import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {JournalTransactionQueue, JournalTransactionQueueResult} from "@app/shared/models/journal-transaction-queue.model";

export const FIND_PAGED_JOURNAL_TRANSACTION_QUEUES = '[JournalTransactionQueue] Find Paged Journal Transaction Queue';
export const FIND_PAGED_JOURNAL_TRANSACTION_QUEUES_SUCCESS = '[JournalTransactionQueue] Find Paged Journal Transaction Queue Success';
export const FIND_PAGED_JOURNAL_TRANSACTION_QUEUES_ERROR = '[JournalTransactionQueue] Find Paged Journal Transaction Queue Error';
export const FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID = '[JournalTransactionQueue] Find Journal Transaction Queue By UUID';
export const FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID_SUCCESS = '[JournalTransactionQueue] Find Journal Transaction Queue By UUID Success';
export const FIND_JOURNAL_TRANSACTION_QUEUE_BY_UUID_ERROR = '[JournalTransactionQueue] Find Journal Transaction Queue By UUID Error';
export const SAVE_JOURNAL_TRANSACTION_QUEUE = '[JournalTransactionQueue] Save Journal Transaction Queue';
export const SAVE_JOURNAL_TRANSACTION_QUEUE_SUCCESS = '[JournalTransactionQueue] Save Journal Transaction Queue Success';
export const SAVE_JOURNAL_TRANSACTION_QUEUE_ERROR = '[JournalTransactionQueue] Save Journal Transaction Queue Error';
export const UPDATE_JOURNAL_TRANSACTION_QUEUE = '[JournalTransactionQueue] Update Journal Transaction Queue';
export const UPDATE_JOURNAL_TRANSACTION_QUEUE_SUCCESS = '[JournalTransactionQueue] Update Journal Transaction Queue Success';
export const UPDATE_JOURNAL_TRANSACTION_QUEUE_ERROR = '[JournalTransactionQueue] Update Journal Transaction Queue Error';
export const REMOVE_JOURNAL_TRANSACTION_QUEUE = '[JournalTransactionQueue] Remove Journal Transaction Queue';
export const REMOVE_JOURNAL_TRANSACTION_QUEUE_SUCCESS = '[JournalTransactionQueue] Remove Journal Transaction Queue Success';
export const REMOVE_JOURNAL_TRANSACTION_QUEUE_ERROR = '[JournalTransactionQueue] Remove Journal Transaction Queue Error';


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

