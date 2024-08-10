import {createSelector} from '@ngrx/store';
import {selectIntegrationModuleState} from '@app/integration/integration.state';

export const selectJournalTransactionQueueState = createSelector(selectIntegrationModuleState, state => state.journalTransactionQueueState);
export const selectJournalTransactionQueueResult = createSelector(selectJournalTransactionQueueState, state => state.JournalTransactionQueueResult);
export const selectJournalTransactionQueues = createSelector(selectJournalTransactionQueueState, state => state.JournalTransactionQueues);
export const selectJournalTransactionQueue = createSelector(selectJournalTransactionQueueState, state => state.JournalTransactionQueue);
