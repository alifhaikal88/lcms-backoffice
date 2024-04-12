import {Action, createReducer, on} from '@ngrx/store';
import {
    findEmailNotificationQueueByUuidSuccessAction,
    findPagedEmailNotificationQueuesSuccessAction
} from "@app/system/email-notification-queues/store/email-notification-queue.action";
import {
    EmailNotificationQueueState,
    initState
} from "@app/system/email-notification-queues/store/email-notification-queue.state";


const reducer = createReducer(
    initState,
    on(findPagedEmailNotificationQueuesSuccessAction, (state, result) => {
        return {...state, emailNotificationQueueResult: result};
    }),
    on(findEmailNotificationQueueByUuidSuccessAction, (state, queue) => {
        return {...state, emailNotificationQueue: queue};
    }),
);

export function emailNotificationQueueReducer(state: EmailNotificationQueueState | undefined, action: Action) {
    return reducer(state, action);
}
