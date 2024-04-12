import {createSelector} from '@ngrx/store';
import {selectSystemModuleState} from '@app/system/system.state';

export const selectApplicationNotificationQueueState = createSelector(selectSystemModuleState, state => state.applicationNotificationQueueState);
export const selectApplicationNotificationQueueResult = createSelector(selectApplicationNotificationQueueState, state => state.applicationNotificationQueueResult);
export const selectApplicationNotificationQueues = createSelector(selectApplicationNotificationQueueState, state => state.applicationNotificationQueues);
export const selectApplicationNotificationQueue = createSelector(selectApplicationNotificationQueueState, state => state.applicationNotificationQueue);
