import {Action, createReducer, on} from '@ngrx/store';
import {
    ApplicationNotificationState,
    initState
} from "@app/dashboard/application-notifications/store/application-notification.state";
import {
    findLatestApplicationNotificationsSuccessAction,
    findPagedApplicationNotificationsSuccessAction
} from "@app/dashboard/application-notifications/store/application-notification.action";


const reducer = createReducer(
    initState,
    on(findPagedApplicationNotificationsSuccessAction, (state, result) => {
        return {...state, applicationNotificationResult: result};
    }),
    on(findLatestApplicationNotificationsSuccessAction, (state, {notifications}) => {
        return {...state, latestApplicationNotifications: notifications};
    }),
);

export function applicationNotificationReducer(state: ApplicationNotificationState | undefined, action: Action) {
    return reducer(state, action);
}
