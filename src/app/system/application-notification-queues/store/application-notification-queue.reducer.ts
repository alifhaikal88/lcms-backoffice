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
        return {...state, configurationResult: result};
    }),
    on(findApplicationNotificationQueueByUuidSuccessAction, (state, configuration) => {
        return {...state, configuration};
    }),
);

export function applicationNotificationQueueReducer(state: ApplicationNotificationQueueState | undefined, action: Action) {
    return reducer(state, action);
}
