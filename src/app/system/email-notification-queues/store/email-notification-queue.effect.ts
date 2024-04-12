import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {SystemService} from '@app/services/system.service';
import {
    findEmailNotificationQueueByUuidAction,
    findEmailNotificationQueueByUuidErrorAction,
    findEmailNotificationQueueByUuidSuccessAction,
    findPagedEmailNotificationQueuesAction,
    findPagedEmailNotificationQueuesErrorAction,
    findPagedEmailNotificationQueuesSuccessAction,
} from './email-notification-queue.action';
import {Router} from "@angular/router";
import {EmailNotificationQueue} from "@app/shared/models/email-notification-queue.model";

@Injectable()
export class EmailNotificationQueueEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private systemService: SystemService) {
    }

    findPagedEmailNotificationQueue$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEmailNotificationQueuesAction),
            switchMap(action => this.systemService.findPagedEmailNotificationQueues(action.filter, action.page)
                .pipe(
                    map((result) => findPagedEmailNotificationQueuesSuccessAction(result)),
                    catchError(error => of(findPagedEmailNotificationQueuesErrorAction(error)))
                )
            )
        ));

    findEmailNotificationQueueByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEmailNotificationQueueByUuidAction),
            switchMap(action => this.systemService.findEmailNotificationQueueByUuid(action.uuid)
                .pipe(
                    map((result) => findEmailNotificationQueueByUuidSuccessAction(result)),
                    catchError(error => of(findEmailNotificationQueueByUuidErrorAction(error))))),
        ));

    // saveEmailNotificationQueue$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(saveEmailNotificationQueueAction),
    //         switchMap((configuration: EmailNotificationQueue) => this.systemService.saveEmailNotificationQueue(configuration)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     saveEmailNotificationQueueSuccessAction(success),
    //                     findPagedEmailNotificationQueuesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'EmailNotificationQueue has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     saveEmailNotificationQueueErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));

    // updateEmailNotificationQueue$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updateEmailNotificationQueueAction),
    //         switchMap((configuration: EmailNotificationQueue) => this.systemService.updateEmailNotificationQueue(configuration)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     updateEmailNotificationQueueSuccessAction(success),
    //                     findPagedEmailNotificationQueuesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'EmailNotificationQueue has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     updateEmailNotificationQueueErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));

    // removeEmailNotificationQueue$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(removeEmailNotificationQueueAction),
    //         switchMap((configuration: EmailNotificationQueue) => this.systemService.removeEmailNotificationQueue(configuration)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     removeEmailNotificationQueueSuccessAction(success),
    //                     findPagedEmailNotificationQueuesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'EmailNotificationQueue has been removed'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     removeEmailNotificationQueueErrorAction(err),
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
