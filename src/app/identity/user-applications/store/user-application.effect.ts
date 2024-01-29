import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Action, select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {IdentityService} from '@app/services/identity.service';
import {UserApplication} from '@app/shared/models/user-application.model';
import {
    selectUserApplication
} from '@app/identity/user-applications/store/user-application.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    claimUserApplicationTaskAction,
    claimUserApplicationTaskSuccessAction,
    completeUserApplicationTaskAction,
    countAssignedUserApplicationAction,
    countAssignedUserApplicationSuccessAction,
    countPooledUserApplicationAction,
    countPooledUserApplicationSuccessAction,
    findAssignedUserApplicationsAction,
    findAssignedUserApplicationsSuccessAction,
    findPagedUserApplicationsAction,
    findPagedUserApplicationsSuccessAction,
    findPooledUserApplicationsAction,
    findPooledUserApplicationsSuccessAction,
    findRecordUserApplicationsAction,
    findRecordUserApplicationsSuccessAction,
    findUserApplicationByReferenceNoAction,
    findUserApplicationByReferenceNoErrorAction,
    findUserApplicationByReferenceNoSuccessAction,
    findUserApplicationRecordByRecordIdAction,
    findUserApplicationRecordByRecordIdSuccessAction,
    findUserApplicationTaskByTaskIdAction,
    findUserApplicationTaskByTaskIdSuccessAction,
    releaseUserApplicationTaskAction,
    releaseUserApplicationTaskSuccessAction,
    removeUserApplicationTaskAction,
    removeUserApplicationTaskSuccessAction,
    startUserApplicationTaskAction,
    startUserApplicationTaskSuccessAction,
    updateUserApplicationAction,
    updateUserApplicationSuccessAction,
    completeUserApplicationTaskSuccessAction,
} from '@app/identity/user-applications/store/user-application.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class UserApplicationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private identityService: IdentityService) {
    }

    findUserApplicationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUserApplicationByReferenceNoAction),
            switchMap(action => this.identityService.findUserApplicationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findUserApplicationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findUserApplicationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedUserApplicationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedUserApplicationsAction),
            switchMap(action => this.identityService.findAssignedUserApplications(action.filter, action.page)
                .pipe(
                    map(result => findAssignedUserApplicationsSuccessAction(result)),
                    catchError(err => of(
                        findUserApplicationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledUserApplicationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledUserApplicationsAction),
            switchMap(action => this.identityService.findPooledUserApplications(action.filter, action.page)
                .pipe(
                    map(result => findPooledUserApplicationsSuccessAction(result)),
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

    findUserApplicationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findUserApplicationTaskByTaskIdAction),
            switchMap(action => this.identityService.findUserApplicationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findUserApplicationTaskByTaskIdSuccessAction(task)),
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

    findUserApplicationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findUserApplicationRecordByRecordIdAction),
            switchMap(action =>
                this.identityService.findUserApplicationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findUserApplicationRecordByRecordIdSuccessAction(record)),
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

    findRecordUserApplications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordUserApplicationsAction),
            switchMap(action =>
                this.identityService.findRecordUserApplications(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordUserApplicationsSuccessAction(result)),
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

    findPagedUserApplications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUserApplicationsAction),
            switchMap(action =>
                this.identityService.findPagedUserApplications(action.filter, action.page)
                    .pipe(
                        map(result => findPagedUserApplicationsSuccessAction(result)),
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


    startUserApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startUserApplicationTaskAction),
            switchMap(action => this.identityService.startUserApplicationTask(action)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-applications/assigned', success.result]);
                        return startUserApplicationTaskSuccessAction(success);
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


    completeUserApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeUserApplicationTaskAction),
            switchMap(action => this.identityService.completeUserApplicationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-applications/assigned']);
                        return completeUserApplicationTaskSuccessAction(success);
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


    claimUserApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimUserApplicationTaskAction),
            switchMap(action =>
                this.identityService.claimUserApplicationTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/user-application-tasks/assigned']);
                            return claimUserApplicationTaskSuccessAction(success);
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

    releaseUserApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseUserApplicationTaskAction),
            switchMap(action =>
                this.identityService.releaseUserApplicationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/user-application-tasks/assigned']);
                            return releaseUserApplicationTaskSuccessAction(success);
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


    removeUserApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeUserApplicationTaskAction),
            switchMap(action => this.identityService.removeUserApplicationTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-application-tasks/assigned']);
                        return removeUserApplicationTaskSuccessAction(success);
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


    updateUserApplication$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateUserApplicationAction),
            switchMap(action => this.identityService.updateUserApplication(action)
                .pipe(
                    concatMap((withdrawal: UserApplication) => [
                        updateUserApplicationSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectUserApplication))),
                    map((latest) => latest[1]),
                    map((request) => findUserApplicationByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));


    countAssignedUserApplicationTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedUserApplicationAction),
        switchMap(action =>
            this.identityService.countAssignedUserApplicationTask()
                .pipe(
                    map(result => countAssignedUserApplicationSuccessAction({count: result})),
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

    countPooledUserApplicationTask = createEffect(() => this.action$.pipe(
        ofType(countPooledUserApplicationAction),
        switchMap(action =>
            this.identityService.countPooledUserApplicationTask()
                .pipe(
                    map(result => countPooledUserApplicationSuccessAction({count: result})),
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
