import {createSelector} from '@ngrx/store';
import {selectSystemModuleState} from '@app/system/system.state';

export const selectEmailNotificationQueueState = createSelector(selectSystemModuleState, state => state.emailNotificationQueueState);
export const selectEmailNotificationQueueResult = createSelector(selectEmailNotificationQueueState, state => state.emailNotificationQueueResult);
export const selectEmailNotificationQueues = createSelector(selectEmailNotificationQueueState, state => state.emailNotificationQueues);
export const selectEmailNotificationQueue = createSelector(selectEmailNotificationQueueState, state => state.emailNotificationQueue);
