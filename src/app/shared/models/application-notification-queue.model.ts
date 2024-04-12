import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ApplicationNotificationQueueStatus} from "@app/shared/models/application-notification-queue-status.enum";

export interface ApplicationNotificationQueue extends MetaObject {
    uuid: string;
    recipient: string;
    message: string;
    queueStatus: ApplicationNotificationQueueStatus
}

export interface ApplicationNotificationQueueResult {
    data: ApplicationNotificationQueue[];
    totalSize: number;
    page: number;
}

export const initApplicationNotificationQueue: ApplicationNotificationQueue = {
    queueStatus: undefined,
    message: "", recipient: "", uuid: ""
};

export const initApplicationNotificationQueues: ApplicationNotificationQueue[] = [];

export const initApplicationNotificationQueueResult: ApplicationNotificationQueueResult = {
    data: [], totalSize: 0, page: 0
};

