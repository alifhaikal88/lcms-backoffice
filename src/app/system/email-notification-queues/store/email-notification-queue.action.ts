import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {EmailNotificationQueue, EmailNotificationQueueResult} from "@app/shared/models/email-notification-queue.model";

export const FIND_PAGED_EMAIL_NOTIFICATION_QUEUES = '[EmailNotificationQueue] Find Paged Email Notification Queue';
export const FIND_PAGED_EMAIL_NOTIFICATION_QUEUES_SUCCESS = '[EmailNotificationQueue] Find Paged Email Notification Queue Success';
export const FIND_PAGED_EMAIL_NOTIFICATION_QUEUES_ERROR = '[EmailNotificationQueue] Find Paged Email Notification Queue Error';
export const FIND_EMAIL_NOTIFICATION_QUEUE_BY_UUID = '[EmailNotificationQueue] Find Email Notification Queue By UUID';
export const FIND_EMAIL_NOTIFICATION_QUEUE_BY_UUID_SUCCESS = '[EmailNotificationQueue] Find Email Notification Queue By UUID Success';
export const FIND_EMAIL_NOTIFICATION_QUEUE_BY_UUID_ERROR = '[EmailNotificationQueue] Find Email Notification Queue By UUID Error';
export const SAVE_EMAIL_NOTIFICATION_QUEUE = '[EmailNotificationQueue] Save Email Notification Queue';
export const SAVE_EMAIL_NOTIFICATION_QUEUE_SUCCESS = '[EmailNotificationQueue] Save Email Notification Queue Success';
export const SAVE_EMAIL_NOTIFICATION_QUEUE_ERROR = '[EmailNotificationQueue] Save Email Notification Queue Error';
export const UPDATE_EMAIL_NOTIFICATION_QUEUE = '[EmailNotificationQueue] Update Email Notification Queue';
export const UPDATE_EMAIL_NOTIFICATION_QUEUE_SUCCESS = '[EmailNotificationQueue] Update Email Notification Queue Success';
export const UPDATE_EMAIL_NOTIFICATION_QUEUE_ERROR = '[EmailNotificationQueue] Update Email Notification Queue Error';
export const REMOVE_EMAIL_NOTIFICATION_QUEUE = '[EmailNotificationQueue] Remove Email Notification Queue';
export const REMOVE_EMAIL_NOTIFICATION_QUEUE_SUCCESS = '[EmailNotificationQueue] Remove Email Notification Queue Success';
export const REMOVE_EMAIL_NOTIFICATION_QUEUE_ERROR = '[EmailNotificationQueue] Remove Email Notification Queue Error';


export const findPagedEmailNotificationQueuesAction = createAction(
    FIND_PAGED_EMAIL_NOTIFICATION_QUEUES,
    props<{ filter: string, page: number }>());

export const findPagedEmailNotificationQueuesSuccessAction = createAction(
    FIND_PAGED_EMAIL_NOTIFICATION_QUEUES_SUCCESS,
    props<EmailNotificationQueueResult>());

export const findPagedEmailNotificationQueuesErrorAction = createAction(
    FIND_PAGED_EMAIL_NOTIFICATION_QUEUES_ERROR,
    props<ApplicationError>());


export const findEmailNotificationQueueByUuidAction = createAction(
    FIND_EMAIL_NOTIFICATION_QUEUE_BY_UUID,
    props<{ uuid: string }>());

export const findEmailNotificationQueueByUuidSuccessAction = createAction(
    FIND_EMAIL_NOTIFICATION_QUEUE_BY_UUID_SUCCESS,
    props<EmailNotificationQueue>());

export const findEmailNotificationQueueByUuidErrorAction = createAction(
    FIND_EMAIL_NOTIFICATION_QUEUE_BY_UUID_ERROR,
    props<ApplicationError>());

export const saveEmailNotificationQueueAction = createAction(
    SAVE_EMAIL_NOTIFICATION_QUEUE,
    props<EmailNotificationQueue>());

export const saveEmailNotificationQueueSuccessAction = createAction(
    SAVE_EMAIL_NOTIFICATION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const saveEmailNotificationQueueErrorAction = createAction(
    SAVE_EMAIL_NOTIFICATION_QUEUE_ERROR,
    props<ApplicationError>());

export const updateEmailNotificationQueueAction = createAction(
    UPDATE_EMAIL_NOTIFICATION_QUEUE,
    props<EmailNotificationQueue>());

export const updateEmailNotificationQueueSuccessAction = createAction(
    UPDATE_EMAIL_NOTIFICATION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const updateEmailNotificationQueueErrorAction = createAction(
    UPDATE_EMAIL_NOTIFICATION_QUEUE_ERROR,
    props<ApplicationError>());

export const removeEmailNotificationQueueAction = createAction(
    REMOVE_EMAIL_NOTIFICATION_QUEUE,
    props<EmailNotificationQueue>());

export const removeEmailNotificationQueueSuccessAction = createAction(
    REMOVE_EMAIL_NOTIFICATION_QUEUE_SUCCESS,
    props<ApplicationSuccess>());

export const removeEmailNotificationQueueErrorAction = createAction(
    REMOVE_EMAIL_NOTIFICATION_QUEUE_ERROR,
    props<ApplicationError>());

