import {
    ApplicationNotificationQueue,
    ApplicationNotificationQueueResult,
    initApplicationNotificationQueue,
    initApplicationNotificationQueueResult,
    initApplicationNotificationQueues
} from "@app/shared/models/application-notification-queue.model";

export interface ApplicationNotificationQueueState {
    applicationNotificationQueueResult: ApplicationNotificationQueueResult;
    applicationNotificationQueues: ApplicationNotificationQueue[];
    applicationNotificationQueue: ApplicationNotificationQueue;
}


export const initState: ApplicationNotificationQueueState = {
    applicationNotificationQueue: initApplicationNotificationQueue,
    applicationNotificationQueues: initApplicationNotificationQueues,
    applicationNotificationQueueResult: initApplicationNotificationQueueResult,
};
