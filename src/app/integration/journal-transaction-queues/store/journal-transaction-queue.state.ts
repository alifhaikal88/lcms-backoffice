import {
    JournalTransactionQueue,
    JournalTransactionQueueResult,
    initJournalTransactionQueue,
    initJournalTransactionQueueResult,
    initJournalTransactionQueues
} from "@app/shared/models/journal-transaction-queue.model";

export interface JournalTransactionQueueState {
    JournalTransactionQueueResult: JournalTransactionQueueResult;
    JournalTransactionQueues: JournalTransactionQueue[];
    JournalTransactionQueue: JournalTransactionQueue;
}


export const initState: JournalTransactionQueueState = {
    JournalTransactionQueue: initJournalTransactionQueue,
    JournalTransactionQueues: initJournalTransactionQueues,
    JournalTransactionQueueResult: initJournalTransactionQueueResult,
};
