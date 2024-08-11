import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ReceiptTransactionQueue, ReceiptTransactionQueueResult} from "@app/shared/models/receipt-transaction-queue.model";

export const FIND_PAGED_RECEIPT_TRANSACTION_QUEUES = '[ReceiptTransactionQueue] Find Paged Receipt Transaction Queue';
export const FIND_PAGED_RECEIPT_TRANSACTION_QUEUES_SUCCESS = '[ReceiptTransactionQueue] Find Paged Receipt Transaction Queue Success';
export const FIND_PAGED_RECEIPT_TRANSACTION_QUEUES_ERROR = '[ReceiptTransactionQueue] Find Paged Receipt Transaction Queue Error';
export const FIND_RECEIPT_TRANSACTION_QUEUE_BY_UUID = '[ReceiptTransactionQueue] Find Receipt Transaction Queue By UUID';
export const FIND_RECEIPT_TRANSACTION_QUEUE_BY_UUID_SUCCESS = '[ReceiptTransactionQueue] Find Receipt Transaction Queue By UUID Success';
export const FIND_RECEIPT_TRANSACTION_QUEUE_BY_UUID_ERROR = '[ReceiptTransactionQueue] Find Receipt Transaction Queue By UUID Error';
export const SAVE_RECEIPT_TRANSACTION_QUEUE = '[ReceiptTransactionQueue] Save Receipt Transaction Queue';
export const SAVE_RECEIPT_TRANSACTION_QUEUE_SUCCESS = '[ReceiptTransactionQueue] Save Receipt Transaction Queue Success';
export const SAVE_RECEIPT_TRANSACTION_QUEUE_ERROR = '[ReceiptTransactionQueue] Save Receipt Transaction Queue Error';
export const UPDATE_RECEIPT_TRANSACTION_QUEUE = '[ReceiptTransactionQueue] Update Receipt Transaction Queue';
export const UPDATE_RECEIPT_TRANSACTION_QUEUE_SUCCESS = '[ReceiptTransactionQueue] Update Receipt Transaction Queue Success';
export const UPDATE_RECEIPT_TRANSACTION_QUEUE_ERROR = '[ReceiptTransactionQueue] Update Receipt Transaction Queue Error';
export const REMOVE_RECEIPT_TRANSACTION_QUEUE = '[ReceiptTransactionQueue] Remove Receipt Transaction Queue';
export const REMOVE_RECEIPT_TRANSACTION_QUEUE_SUCCESS = '[ReceiptTransactionQueue] Remove Receipt Transaction Queue Success';
export const REMOVE_RECEIPT_TRANSACTION_QUEUE_ERROR = '[ReceiptTransactionQueue] Remove Receipt Transaction Queue Error';


export const findPagedReceiptTransactionQueuesAction = createAction(
    FIND_PAGED_RECEIPT_TRANSACTION_QUEUES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedReceiptTransactionQueuesSuccessAction = createAction(
    FIND_PAGED_RECEIPT_TRANSACTION_QUEUES_SUCCESS,
    props<ReceiptTransactionQueueResult>());

export const findPagedReceiptTransactionQueuesErrorAction = createAction(
    FIND_PAGED_RECEIPT_TRANSACTION_QUEUES_ERROR,
    props<ApplicationError>());


export const findReceiptTransactionQueueByUuidAction = createAction(
    FIND_RECEIPT_TRANSACTION_QUEUE_BY_UUID,
    props<{ uuid: string }>());

export const findReceiptTransactionQueueByUuidSuccessAction = createAction(
    FIND_RECEIPT_TRANSACTION_QUEUE_BY_UUID_SUCCESS,
    props<ReceiptTransactionQueue>());

export const findReceiptTransactionQueueByUuidErrorAction = createAction(
    FIND_RECEIPT_TRANSACTION_QUEUE_BY_UUID_ERROR,
    props<ApplicationError>());

export const saveReceiptTransactionQueueAction = createAction(
    SAVE_RECEIPT_TRANSACTION_QUEUE,
    props<ReceiptTransactionQueue>());

export const saveReceiptTransactionQueueSuccessAction = createAction(
    SAVE_RECEIPT_TRANSACTION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const saveReceiptTransactionQueueErrorAction = createAction(
    SAVE_RECEIPT_TRANSACTION_QUEUE_ERROR,
    props<ApplicationError>());

export const updateReceiptTransactionQueueAction = createAction(
    UPDATE_RECEIPT_TRANSACTION_QUEUE,
    props<ReceiptTransactionQueue>());

export const updateReceiptTransactionQueueSuccessAction = createAction(
    UPDATE_RECEIPT_TRANSACTION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const updateReceiptTransactionQueueErrorAction = createAction(
    UPDATE_RECEIPT_TRANSACTION_QUEUE_ERROR,
    props<ApplicationError>());

export const removeReceiptTransactionQueueAction = createAction(
    REMOVE_RECEIPT_TRANSACTION_QUEUE,
    props<ReceiptTransactionQueue>());

export const removeReceiptTransactionQueueSuccessAction = createAction(
    REMOVE_RECEIPT_TRANSACTION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const removeReceiptTransactionQueueErrorAction = createAction(
    REMOVE_RECEIPT_TRANSACTION_QUEUE_ERROR,
    props<ApplicationError>());

