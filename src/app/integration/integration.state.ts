import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {
    JournalTransactionQueueState
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.state";
import {
    journalTransactionQueueReducer
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.reducer";
import {
    receiptTransactionQueueReducer
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.reducer";
import {
    ReceiptTransactionQueueState
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.state";

export const FEATURE_NAME = 'integration';
export const selectIntegrationModuleState = createFeatureSelector<IntegrationModuleState>(
    FEATURE_NAME
);

export interface IntegrationModuleState {
    journalTransactionQueueState: JournalTransactionQueueState;
    receiptTransactionQueueState: ReceiptTransactionQueueState;
}

export const reducers: ActionReducerMap<IntegrationModuleState> = {
    journalTransactionQueueState: journalTransactionQueueReducer,
    receiptTransactionQueueState: receiptTransactionQueueReducer,
};

export interface State extends AppState {
    integration: IntegrationModuleState;
}

