import {
    ReceiptTransactionQueue,
    ReceiptTransactionQueueResult,
    initReceiptTransactionQueue,
    initReceiptTransactionQueueResult,
    initReceiptTransactionQueues
} from "@app/shared/models/receipt-transaction-queue.model";

export interface ReceiptTransactionQueueState {
    receiptTransactionQueueResult: ReceiptTransactionQueueResult;
    receiptTransactionQueues: ReceiptTransactionQueue[];
    receiptTransactionQueue: ReceiptTransactionQueue;
}


export const initState: ReceiptTransactionQueueState = {
    receiptTransactionQueue: initReceiptTransactionQueue,
    receiptTransactionQueues: initReceiptTransactionQueues,
    receiptTransactionQueueResult: initReceiptTransactionQueueResult,
};
