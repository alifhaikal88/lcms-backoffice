import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {EmailNotificationQueueStatus} from "@app/shared/models/email-notification-queue-status.enum";

export interface EmailNotificationQueue extends MetaObject {
    uuid: string;
    from: string;
    to: string;
    cc: string;
    bcc: string;
    body: string;
    queueStatus: EmailNotificationQueueStatus;
}

export interface EmailNotificationQueueResult {
    data: EmailNotificationQueue[];
    totalSize: number;
    page: number;
}

export const initEmailNotificationQueue: EmailNotificationQueue = {
    queueStatus: undefined,
    bcc: "", body: "", cc: "", from: "", to: "", uuid: ""
};

export const initEmailNotificationQueues: EmailNotificationQueue[] = [];

export const initEmailNotificationQueueResult: EmailNotificationQueueResult = {
    data: [], totalSize: 0, page: 0
};

