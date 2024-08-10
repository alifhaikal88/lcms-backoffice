import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {
    JournalTransactionQueueState
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.state";
import {
    journalTransactionQueueReducer
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.reducer";

export const FEATURE_NAME = 'integration';
export const selectIntegrationModuleState = createFeatureSelector<IntegrationModuleState>(
    FEATURE_NAME
);

export interface IntegrationModuleState {
    journalTransactionQueueState: JournalTransactionQueueState;
}

export const reducers: ActionReducerMap<IntegrationModuleState> = {
    journalTransactionQueueState: journalTransactionQueueReducer,
};

export interface State extends AppState {
    integration: IntegrationModuleState;
}

