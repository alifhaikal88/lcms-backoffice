import {Action, createReducer, on} from '@ngrx/store';
import {
    findReceiptTransactionQueueByUuidSuccessAction,
    findPagedReceiptTransactionQueuesSuccessAction
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.action";
import {
    ReceiptTransactionQueueState,
    initState
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.state";


const reducer = createReducer(
    initState,
    on(findPagedReceiptTransactionQueuesSuccessAction, (state, result) => {
        return {...state, receiptTransactionQueueResult: result};
    }),
    on(findReceiptTransactionQueueByUuidSuccessAction, (state, queue) => {
        return {...state, receiptTransactionQueue: queue};
    }),
);

export function receiptTransactionQueueReducer(state: ReceiptTransactionQueueState | undefined, action: Action) {
    return reducer(state, action);
}
