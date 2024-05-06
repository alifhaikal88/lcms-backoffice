import {
    ApplicationNotification,
    ApplicationNotificationResult,
    initApplicationNotificationResult,
    initApplicationNotifications
} from "@app/shared/models/application-notification.model";

export interface ApplicationNotificationState {
    applicationNotificationResult: ApplicationNotificationResult;
    latestApplicationNotifications: ApplicationNotification[];
}


export const initState: ApplicationNotificationState = {
    applicationNotificationResult: initApplicationNotificationResult,
    latestApplicationNotifications: initApplicationNotifications,
};
