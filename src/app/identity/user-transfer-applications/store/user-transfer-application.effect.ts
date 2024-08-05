import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {IdentityService} from '@app/services/identity.service';
import {UserTransferApplication} from '@app/shared/models/user-transfer-application.model';
import {
    selectUserTransferApplication
} from '@app/identity/user-transfer-applications/store/user-transfer-application.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimUserTransferApplicationTaskAction,
    claimUserTransferApplicationTaskSuccessAction,
    completeUserTransferApplicationTaskAction,
    completeUserTransferApplicationTaskSuccessAction,
    countUserTransferApplicationTaskAction,
    countUserTransferApplicationTaskSuccessAction,
    findArchivedUserTransferApplicationsAction,
    findArchivedUserTransferApplicationsSuccessAction,
    findAssignedUserTransferApplicationsAction,
    findAssignedUserTransferApplicationsSuccessAction,
    findPagedUserTransferApplicationsAction,
    findPagedUserTransferApplicationsSuccessAction,
    findPooledUserTransferApplicationsAction,
    findPooledUserTransferApplicationsSuccessAction,
    findUserTransferApplicationByReferenceNoAction,
    findUserTransferApplicationByReferenceNoErrorAction,
    findUserTransferApplicationByReferenceNoSuccessAction,
    findUserTransferApplicationRecordByRecordIdAction,
    findUserTransferApplicationRecordByRecordIdSuccessAction,
    findUserTransferApplicationTaskByTaskIdAction,
    findUserTransferApplicationTaskByTaskIdSuccessAction,
    releaseUserTransferApplicationTaskAction,
    releaseUserTransferApplicationTaskSuccessAction,
    removeUserTransferApplicationTaskAction,
    removeUserTransferApplicationTaskSuccessAction,
    startUserTransferApplicationTaskAction,
    startUserTransferApplicationTaskSuccessAction,
    updateUserTransferApplicationAction,
    updateUserTransferApplicationErrorAction,
    updateUserTransferApplicationSuccessAction,
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class UserTransferApplicationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private identityService: IdentityService) {
    }

    findUserTransferApplicationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUserTransferApplicationByReferenceNoAction),
            switchMap(action => this.identityService.findUserTransferApplicationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findUserTransferApplicationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findUserTransferApplicationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedUserTransferApplicationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedUserTransferApplicationsAction),
            switchMap(action => this.identityService.findAssignedUserTransferApplications(action.filter, action.page)
                .pipe(
                    map(result => findAssignedUserTransferApplicationsSuccessAction(result)),
                    catchError(err => of(
                        findUserTransferApplicationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledUserTransferApplicationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledUserTransferApplicationsAction),
            switchMap(action => this.identityService.findPooledUserTransferApplications(action.filter, action.page)
                .pipe(
                    map(result => findPooledUserTransferApplicationsSuccessAction(result)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            ))
    );

    findArchivedUserTransferApplications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedUserTransferApplicationsAction),
            switchMap(action =>
                this.identityService.findArchivedUserTransferApplications(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.page,
                ).pipe(
                    map(result => findArchivedUserTransferApplicationsSuccessAction(result)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            )
        ));


    findUserTransferApplicationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findUserTransferApplicationTaskByTaskIdAction),
            switchMap(action => this.identityService.findUserTransferApplicationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findUserTransferApplicationTaskByTaskIdSuccessAction(task)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            )
        ));

    findUserTransferApplicationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findUserTransferApplicationRecordByRecordIdAction),
            switchMap(action =>
                this.identityService.findUserTransferApplicationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findUserTransferApplicationRecordByRecordIdSuccessAction(record)),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));

    findPagedUserTransferApplications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUserTransferApplicationsAction),
            switchMap(action =>
                this.identityService.findPagedUserTransferApplications(action.filter, action.page)
                    .pipe(
                        map(result => findPagedUserTransferApplicationsSuccessAction(result)),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));


    startUserTransferApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startUserTransferApplicationTaskAction),
            switchMap(starter => this.identityService.startUserTransferApplicationTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['/identity/user-transfer-applications/inbox/assigned', success.result]);
                        return startUserTransferApplicationTaskSuccessAction(success);
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                ))
        ));


    completeUserTransferApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeUserTransferApplicationTaskAction),
            switchMap(action => this.identityService.completeUserTransferApplicationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['/identity/user-transfer-applications/inbox/assigned']);
                        return completeUserTransferApplicationTaskSuccessAction(success);
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            )
        ));


    claimUserTransferApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimUserTransferApplicationTaskAction),
            switchMap(action =>
                this.identityService.claimUserTransferApplicationTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/user-application-tasks/inbox/assigned']);
                            return claimUserTransferApplicationTaskSuccessAction(success);
                        }),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));

    releaseUserTransferApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseUserTransferApplicationTaskAction),
            switchMap(action =>
                this.identityService.releaseUserTransferApplicationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/user-application-tasks/inbox/assigned']);
                            return releaseUserTransferApplicationTaskSuccessAction(success);
                        }),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));


    removeUserTransferApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeUserTransferApplicationTaskAction),
            switchMap(action => this.identityService.removeUserTransferApplicationTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-application-tasks/inbox/assigned']);
                        return removeUserTransferApplicationTaskSuccessAction(success);
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )),
        ));


    updateUserTransferApplication$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateUserTransferApplicationAction),
            switchMap(action => this.identityService.updateUserTransferApplication(action)
                .pipe(
                    concatMap((withdrawal: UserTransferApplication) => [
                        updateUserTransferApplicationSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectUserTransferApplication))),
                    map((latest) => latest[1]),
                    map((request) => findUserTransferApplicationByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => of(updateUserTransferApplicationErrorAction(err))
                    )
                )
            ),
        ));


    countUserTransferApplicationTask = createEffect(() => this.action$.pipe(
        ofType(countUserTransferApplicationTaskAction),
        switchMap(action =>
            this.identityService.countUserTransferApplicationTask()
                .pipe(
                    map(result => countUserTransferApplicationTaskSuccessAction(result)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
        )
    ));
}
