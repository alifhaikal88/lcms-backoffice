import {MetaObject} from '@app/shared/models/meta-object.model';
import {EmailQueueStatus} from '@app/shared/models/email-queue-status.enum';

export interface EmailQueue extends MetaObject {
    to: string;
    bcc: string;
    cc: string;
    subject: string;
    body: string;
    errorCount: string;
    errorMessage: string;
    queuedDate: Date;
    queueStatus: EmailQueueStatus;
}

export interface EmailQueueResult {
    data: EmailQueue[];
    totalSize: number;
    page: number;
}

export const initEmailQueueState: EmailQueue = {
    bcc: "",
    body: "",
    cc: "",
    createdDate: undefined,
    errorCount: "",
    errorMessage: "",
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queuedDate: undefined,
    subject: "",
    to: "",
    queueStatus: EmailQueueStatus.QUEUED
};

export const initEmailQueues: EmailQueue[] = [];

export const initEmailQueueResult: EmailQueueResult = {
    data: [], totalSize: 0, page: 0
};
