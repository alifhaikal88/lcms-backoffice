import {Action, createReducer, on} from '@ngrx/store';
import {
    findApplicationNotificationQueueByUuidSuccessAction,
    findPagedApplicationNotificationQueuesSuccessAction
} from "@app/system/application-notification-queues/store/application-notification-queue.action";
import {
    ApplicationNotificationQueueState,
    initState
} from "@app/system/application-notification-queues/store/application-notification-queue.state";


const reducer = createReducer(
    initState,
    on(findPagedApplicationNotificationQueuesSuccessAction, (state, result) => {
        return {...state, applicationNotificationQueueResult: result};
    }),
    on(findApplicationNotificationQueueByUuidSuccessAction, (state, queue) => {
        return {...state, applicationNotificationQueue: queue};
    }),
);

export function applicationNotificationQueueReducer(state: ApplicationNotificationQueueState | undefined, action: Action) {
    return reducer(state, action);
}
