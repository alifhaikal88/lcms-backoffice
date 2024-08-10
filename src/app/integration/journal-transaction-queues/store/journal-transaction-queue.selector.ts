import {createSelector} from '@ngrx/store';
import {selectIntegrationModuleState} from '@app/integration/integration.state';

export const selectJournalTransactionQueueState = createSelector(selectIntegrationModuleState, state => state.journalTransactionQueueState);
export const selectJournalTransactionQueueResult = createSelector(selectJournalTransactionQueueState, state => state.journalTransactionQueueResult);
export const selectJournalTransactionQueues = createSelector(selectJournalTransactionQueueState, state => state.journalTransactionQueues);
export const selectJournalTransactionQueue = createSelector(selectJournalTransactionQueueState, state => state.journalTransactionQueue);
