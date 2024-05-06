import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {
    ApplicationNotificationQueue,
    ApplicationNotificationQueueResult
} from "@app/shared/models/application-notification-queue.model";

export const FIND_PAGED_APPLICATION_NOTIFICATION_QUEUES = '[ApplicationNotificationQueue] Find Paged Application Notification Queue';
export const FIND_PAGED_APPLICATION_NOTIFICATION_QUEUES_SUCCESS = '[ApplicationNotificationQueue] Find Paged Application Notification Queue Success';
export const FIND_PAGED_APPLICATION_NOTIFICATION_QUEUES_ERROR = '[ApplicationNotificationQueue] Find Paged Application Notification Queue Error';
export const FIND_APPLICATION_NOTIFICATION_QUEUE_BY_UUID = '[ApplicationNotificationQueue] Find Application Notification Queue By UUID';
export const FIND_APPLICATION_NOTIFICATION_QUEUE_BY_UUID_SUCCESS = '[ApplicationNotificationQueue] Find Application Notification Queue By UUID Success';
export const FIND_APPLICATION_NOTIFICATION_QUEUE_BY_UUID_ERROR = '[ApplicationNotificationQueue] Find Application Notification Queue By UUID Error';
export const SAVE_APPLICATION_NOTIFICATION_QUEUE = '[ApplicationNotificationQueue] Save Application Notification Queue';
export const SAVE_APPLICATION_NOTIFICATION_QUEUE_SUCCESS = '[ApplicationNotificationQueue] Save Application Notification Queue Success';
export const SAVE_APPLICATION_NOTIFICATION_QUEUE_ERROR = '[ApplicationNotificationQueue] Save Application Notification Queue Error';
export const UPDATE_APPLICATION_NOTIFICATION_QUEUE = '[ApplicationNotificationQueue] Update Application Notification Queue';
export const UPDATE_APPLICATION_NOTIFICATION_QUEUE_SUCCESS = '[ApplicationNotificationQueue] Update Application Notification Queue Success';
export const UPDATE_APPLICATION_NOTIFICATION_QUEUE_ERROR = '[ApplicationNotificationQueue] Update Application Notification Queue Error';
export const REMOVE_APPLICATION_NOTIFICATION_QUEUE = '[ApplicationNotificationQueue] Remove Application Notification Queue';
export const REMOVE_APPLICATION_NOTIFICATION_QUEUE_SUCCESS = '[ApplicationNotificationQueue] Remove Application Notification Queue Success';
export const REMOVE_APPLICATION_NOTIFICATION_QUEUE_ERROR = '[ApplicationNotificationQueue] Remove Application Notification Queue Error';


export const findPagedApplicationNotificationQueuesAction = createAction(
    FIND_PAGED_APPLICATION_NOTIFICATION_QUEUES,
    props<{ filter: string, page: number }>());

export const findPagedApplicationNotificationQueuesSuccessAction = createAction(
    FIND_PAGED_APPLICATION_NOTIFICATION_QUEUES_SUCCESS,
    props<ApplicationNotificationQueueResult>());

export const findPagedApplicationNotificationQueuesErrorAction = createAction(
    FIND_PAGED_APPLICATION_NOTIFICATION_QUEUES_ERROR,
    props<ApplicationError>());


export const findApplicationNotificationQueueByUuidAction = createAction(
    FIND_APPLICATION_NOTIFICATION_QUEUE_BY_UUID,
    props<{ uuid: string }>());

export const findApplicationNotificationQueueByUuidSuccessAction = createAction(
    FIND_APPLICATION_NOTIFICATION_QUEUE_BY_UUID_SUCCESS,
    props<ApplicationNotificationQueue>());

export const findApplicationNotificationQueueByUuidErrorAction = createAction(
    FIND_APPLICATION_NOTIFICATION_QUEUE_BY_UUID_ERROR,
    props<ApplicationError>());

export const saveApplicationNotificationQueueAction = createAction(
    SAVE_APPLICATION_NOTIFICATION_QUEUE,
    props<ApplicationNotificationQueue>());

export const saveApplicationNotificationQueueSuccessAction = createAction(
    SAVE_APPLICATION_NOTIFICATION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const saveApplicationNotificationQueueErrorAction = createAction(
    SAVE_APPLICATION_NOTIFICATION_QUEUE_ERROR,
    props<ApplicationError>());

export const updateApplicationNotificationQueueAction = createAction(
    UPDATE_APPLICATION_NOTIFICATION_QUEUE,
    props<ApplicationNotificationQueue>());

export const updateApplicationNotificationQueueSuccessAction = createAction(
    UPDATE_APPLICATION_NOTIFICATION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const updateApplicationNotificationQueueErrorAction = createAction(
    UPDATE_APPLICATION_NOTIFICATION_QUEUE_ERROR,
    props<ApplicationError>());

export const removeApplicationNotificationQueueAction = createAction(
    REMOVE_APPLICATION_NOTIFICATION_QUEUE,
    props<ApplicationNotificationQueue>());

export const removeApplicationNotificationQueueSuccessAction = createAction(
    REMOVE_APPLICATION_NOTIFICATION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const removeApplicationNotificationQueueErrorAction = createAction(
    REMOVE_APPLICATION_NOTIFICATION_QUEUE_ERROR,
    props<ApplicationError>());

