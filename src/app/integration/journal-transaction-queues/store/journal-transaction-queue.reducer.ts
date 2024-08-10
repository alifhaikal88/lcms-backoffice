import {Action, createReducer, on} from '@ngrx/store';
import {
    findJournalTransactionQueueByUuidSuccessAction,
    findPagedJournalTransactionQueuesSuccessAction
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.action";
import {
    JournalTransactionQueueState,
    initState
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.state";


const reducer = createReducer(
    initState,
    on(findPagedJournalTransactionQueuesSuccessAction, (state, result) => {
        return {...state, journalTransactionQueueResult: result};
    }),
    on(findJournalTransactionQueueByUuidSuccessAction, (state, queue) => {
        return {...state, journalTransactionQueue: queue};
    }),
);

export function journalTransactionQueueReducer(state: JournalTransactionQueueState | undefined, action: Action) {
    return reducer(state, action);
}
