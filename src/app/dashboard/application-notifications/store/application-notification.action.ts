import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {
    ApplicationNotification,
    ApplicationNotificationResult
} from "@app/shared/models/application-notification.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

export const FIND_PAGED_APPLICATION_NOTIFICATIONS = '[ApplicationNotification] Find Paged Application Notifications';
export const FIND_PAGED_APPLICATION_NOTIFICATIONS_SUCCESS = '[ApplicationNotification] Find Paged Application Notifications Success';
export const FIND_PAGED_APPLICATION_NOTIFICATIONS_ERROR = '[ApplicationNotification] Find Paged Application Notifications Error';
export const FIND_LATEST_APPLICATION_NOTIFICATIONS = '[ApplicationNotification] Find Latest Application Notifications';
export const FIND_LATEST_APPLICATION_NOTIFICATIONS_SUCCESS = '[ApplicationNotification] Find Latest Application Notifications Success';
export const FIND_LATEST_APPLICATION_NOTIFICATIONS_ERROR = '[ApplicationNotification] Find Latest Application Notifications Error';
export const DISMISS_LATEST_APPLICATION_NOTIFICATIONS = '[ApplicationNotification] Dismiss Latest Application Notifications';
export const DISMISS_LATEST_APPLICATION_NOTIFICATIONS_SUCCESS = '[ApplicationNotification] Dismiss Latest Application Notifications Success';
export const DISMISS_LATEST_APPLICATION_NOTIFICATIONS_ERROR = '[ApplicationNotification] Dismiss Latest Application Notifications Error';
export const DISMISS_APPLICATION_NOTIFICATION = '[ApplicationNotification] Dismiss Application Notification';
export const DISMISS_APPLICATION_NOTIFICATION_SUCCESS = '[ApplicationNotification] Dismiss Application Notification Success';
export const DISMISS_APPLICATION_NOTIFICATION_ERROR = '[ApplicationNotification] Dismiss Application Notification Error';


export const findPagedApplicationNotificationsAction = createAction(
    FIND_PAGED_APPLICATION_NOTIFICATIONS,
    props<{ filter: string, page: number }>());

export const findPagedApplicationNotificationsSuccessAction = createAction(
    FIND_PAGED_APPLICATION_NOTIFICATIONS_SUCCESS,
    props<ApplicationNotificationResult>());

export const findPagedApplicationNotificationsErrorAction = createAction(
    FIND_PAGED_APPLICATION_NOTIFICATIONS_ERROR,
    props<ApplicationError>());
export const findLatestApplicationNotificationsAction = createAction(
    FIND_LATEST_APPLICATION_NOTIFICATIONS);

export const findLatestApplicationNotificationsSuccessAction = createAction(
    FIND_LATEST_APPLICATION_NOTIFICATIONS_SUCCESS,
    props<{ notifications: ApplicationNotification[] }>());

export const findLatestApplicationNotificationsErrorAction = createAction(
    FIND_LATEST_APPLICATION_NOTIFICATIONS_ERROR,
    props<ApplicationError>());

export const dismissLatestApplicationNotificationsAction = createAction(
    DISMISS_LATEST_APPLICATION_NOTIFICATIONS);

export const dismissLatestApplicationNotificationsSuccessAction = createAction(
    DISMISS_LATEST_APPLICATION_NOTIFICATIONS_SUCCESS,
    props<ApplicationSuccess>());

export const dismissLatestApplicationNotificationsErrorAction = createAction(
    DISMISS_LATEST_APPLICATION_NOTIFICATIONS_ERROR,
    props<ApplicationError>());

export const dismissApplicationNotificationAction = createAction(
    DISMISS_APPLICATION_NOTIFICATION,
    props<ApplicationNotification>());

export const dismissApplicationNotificationSuccessAction = createAction(
    DISMISS_APPLICATION_NOTIFICATION_SUCCESS,
    props<ApplicationSuccess>());

export const dismissApplicationNotificationErrorAction = createAction(
    DISMISS_APPLICATION_NOTIFICATION_ERROR,
    props<ApplicationError>());

