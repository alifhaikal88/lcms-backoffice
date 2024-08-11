import {createSelector} from '@ngrx/store';
import {selectIntegrationModuleState} from '@app/integration/integration.state';

export const selectReceiptTransactionQueueState = createSelector(selectIntegrationModuleState, state => state.receiptTransactionQueueState);
export const selectReceiptTransactionQueueResult = createSelector(selectReceiptTransactionQueueState, state => state.receiptTransactionQueueResult);
export const selectReceiptTransactionQueues = createSelector(selectReceiptTransactionQueueState, state => state.receiptTransactionQueues);
export const selectReceiptTransactionQueue = createSelector(selectReceiptTransactionQueueState, state => state.receiptTransactionQueue);
