import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {Router} from "@angular/router";
import {DashboardService} from "@app/services/dashboard.service";
import {
    dismissLatestApplicationNotificationsAction,
    dismissLatestApplicationNotificationsErrorAction,
    dismissLatestApplicationNotificationsSuccessAction,
    findLatestApplicationNotificationsAction,
    findLatestApplicationNotificationsErrorAction,
    findLatestApplicationNotificationsSuccessAction,
    findPagedApplicationNotificationsAction,
    findPagedApplicationNotificationsErrorAction,
    findPagedApplicationNotificationsSuccessAction
} from "@app/dashboard/application-notifications/store/application-notification.action";

@Injectable()
export class ApplicationNotificationEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private dashboardService: DashboardService) {
    }

    findPagedApplicationNotification$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedApplicationNotificationsAction),
            switchMap(action => this.dashboardService.findPagedApplicationNotifications(action.filter, action.page)
                .pipe(
                    map((result) => findPagedApplicationNotificationsSuccessAction(result)),
                    catchError(error => of(findPagedApplicationNotificationsErrorAction(error)))
                )
            )
        )
    );

    findLatestApplicationNotification$ = createEffect(() =>
        this.action$.pipe(
            ofType(findLatestApplicationNotificationsAction),
            switchMap(action => this.dashboardService.findLatestApplicationNotifications()
                .pipe(
                    map((notifications) => findLatestApplicationNotificationsSuccessAction({notifications: notifications})),
                    catchError(error => of(findLatestApplicationNotificationsErrorAction(error)))
                )
            )
        )
    );
    dismissLatestApplicationNotification$ = createEffect(() =>
        this.action$.pipe(
            ofType(dismissLatestApplicationNotificationsAction),
            switchMap(action => this.dashboardService.dismissLatestApplicationNotifications()
                .pipe(
                    map((success) => dismissLatestApplicationNotificationsSuccessAction(success)),
                    catchError(error => of(dismissLatestApplicationNotificationsErrorAction(error)))
                )
            )
        )
    );
}
