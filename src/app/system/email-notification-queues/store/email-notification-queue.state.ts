import {
    EmailNotificationQueue,
    EmailNotificationQueueResult,
    initEmailNotificationQueue,
    initEmailNotificationQueueResult,
    initEmailNotificationQueues
} from "@app/shared/models/email-notification-queue.model";

export interface EmailNotificationQueueState {
    emailNotificationQueueResult: EmailNotificationQueueResult;
    emailNotificationQueues: EmailNotificationQueue[];
    emailNotificationQueue: EmailNotificationQueue;
}


export const initState: EmailNotificationQueueState = {
    emailNotificationQueue: initEmailNotificationQueue,
    emailNotificationQueues: initEmailNotificationQueues,
    emailNotificationQueueResult: initEmailNotificationQueueResult,
};
