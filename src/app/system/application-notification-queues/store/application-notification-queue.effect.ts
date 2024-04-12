import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {SystemService} from '@app/services/system.service';
import {
    findApplicationNotificationQueueByUuidAction,
    findApplicationNotificationQueueByUuidErrorAction,
    findApplicationNotificationQueueByUuidSuccessAction,
    findPagedApplicationNotificationQueuesAction,
    findPagedApplicationNotificationQueuesErrorAction,
    findPagedApplicationNotificationQueuesSuccessAction,
} from './application-notification-queue.action';
import {Router} from "@angular/router";
import {ApplicationNotificationQueue} from "@app/shared/models/application-notification-queue.model";

@Injectable()
export class ApplicationNotificationQueueEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private systemService: SystemService) {
    }

    findPagedApplicationNotificationQueue$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedApplicationNotificationQueuesAction),
            switchMap(action => this.systemService.findPagedApplicationNotificationQueues(action.filter, action.page)
                .pipe(
                    map((result) => findPagedApplicationNotificationQueuesSuccessAction(result)),
                    catchError(error => of(findPagedApplicationNotificationQueuesErrorAction(error)))
                )
            )
        ));

    findApplicationNotificationQueueByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findApplicationNotificationQueueByUuidAction),
            switchMap(action => this.systemService.findApplicationNotificationQueueByUuid(action.uuid)
                .pipe(
                    map((result) => findApplicationNotificationQueueByUuidSuccessAction(result)),
                    catchError(error => of(findApplicationNotificationQueueByUuidErrorAction(error))))),
        ));

    // saveApplicationNotificationQueue$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(saveApplicationNotificationQueueAction),
    //         switchMap((configuration: ApplicationNotificationQueue) => this.systemService.saveApplicationNotificationQueue(configuration)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     saveApplicationNotificationQueueSuccessAction(success),
    //                     findPagedApplicationNotificationQueuesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'ApplicationNotificationQueue has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     saveApplicationNotificationQueueErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));

    // updateApplicationNotificationQueue$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updateApplicationNotificationQueueAction),
    //         switchMap((configuration: ApplicationNotificationQueue) => this.systemService.updateApplicationNotificationQueue(configuration)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     updateApplicationNotificationQueueSuccessAction(success),
    //                     findPagedApplicationNotificationQueuesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'ApplicationNotificationQueue has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     updateApplicationNotificationQueueErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));

    // removeApplicationNotificationQueue$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(removeApplicationNotificationQueueAction),
    //         switchMap((configuration: ApplicationNotificationQueue) => this.systemService.removeApplicationNotificationQueue(configuration)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     removeApplicationNotificationQueueSuccessAction(success),
    //                     findPagedApplicationNotificationQueuesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'ApplicationNotificationQueue has been removed'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     removeApplicationNotificationQueueErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));
}
