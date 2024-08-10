import {
    JournalTransactionQueue,
    JournalTransactionQueueResult,
    initJournalTransactionQueue,
    initJournalTransactionQueueResult,
    initJournalTransactionQueues
} from "@app/shared/models/journal-transaction-queue.model";

export interface JournalTransactionQueueState {
    journalTransactionQueueResult: JournalTransactionQueueResult;
    journalTransactionQueues: JournalTransactionQueue[];
    journalTransactionQueue: JournalTransactionQueue;
}


export const initState: JournalTransactionQueueState = {
    journalTransactionQueue: initJournalTransactionQueue,
    journalTransactionQueues: initJournalTransactionQueues,
    journalTransactionQueueResult: initJournalTransactionQueueResult,
};
