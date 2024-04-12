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
        return {...state, configurationResult: result};
    }),
    on(findEmailNotificationQueueByUuidSuccessAction, (state, configuration) => {
        return {...state, configuration};
    }),
);

export function emailNotificationQueueReducer(state: EmailNotificationQueueState | undefined, action: Action) {
    return reducer(state, action);
}
