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
    id: null,
    to: "",
    bcc: "",
    cc: "",
    subject: "",
    body: "",
    errorCount: "",
    errorMessage: "",
    queuedDate: "",
    queueStatus: EmailQueueStatus.QUEUED,
};

export const initEmailQueuesState: EmailQueue[] = [];

export const initEmailQueueResultState: EmailQueueResult = {
    data: [], totalSize: 0, page: 0
};
