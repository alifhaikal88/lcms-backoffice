import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {IdentityService} from '@app/services/identity.service';
import {UserOnboardingApplication} from '@app/shared/models/user-onboarding-application.model';
import {
    selectUserOnboardingApplication
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimUserOnboardingApplicationTaskAction,
    claimUserOnboardingApplicationTaskSuccessAction,
    completeUserOnboardingApplicationTaskAction,
    completeUserOnboardingApplicationTaskSuccessAction,
    countUserOnboardingApplicationTaskAction,
    countUserOnboardingApplicationTaskSuccessAction,
    findArchivedUserOnboardingApplicationsAction,
    findArchivedUserOnboardingApplicationsSuccessAction,
    findAssignedUserOnboardingApplicationsAction,
    findAssignedUserOnboardingApplicationsSuccessAction,
    findPagedUserOnboardingApplicationsAction,
    findPagedUserOnboardingApplicationsSuccessAction,
    findPooledUserOnboardingApplicationsAction,
    findPooledUserOnboardingApplicationsSuccessAction,
    findUserOnboardingApplicationByReferenceNoAction,
    findUserOnboardingApplicationByReferenceNoErrorAction,
    findUserOnboardingApplicationByReferenceNoSuccessAction,
    findUserOnboardingApplicationRecordByRecordIdAction,
    findUserOnboardingApplicationRecordByRecordIdSuccessAction,
    findUserOnboardingApplicationTaskByTaskIdAction,
    findUserOnboardingApplicationTaskByTaskIdSuccessAction,
    releaseUserOnboardingApplicationTaskAction,
    releaseUserOnboardingApplicationTaskSuccessAction,
    removeUserOnboardingApplicationTaskAction,
    removeUserOnboardingApplicationTaskSuccessAction,
    startUserOnboardingApplicationTaskAction,
    startUserOnboardingApplicationTaskSuccessAction,
    updateUserOnboardingApplicationAction,
    updateUserOnboardingApplicationErrorAction,
    updateUserOnboardingApplicationSuccessAction,
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class UserOnboardingApplicationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private identityService: IdentityService) {
    }

    findUserOnboardingApplicationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUserOnboardingApplicationByReferenceNoAction),
            switchMap(action => this.identityService.findUserOnboardingApplicationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findUserOnboardingApplicationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findUserOnboardingApplicationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedUserOnboardingApplicationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedUserOnboardingApplicationsAction),
            switchMap(action => this.identityService.findAssignedUserOnboardingApplications(action.filter, action.page)
                .pipe(
                    map(result => findAssignedUserOnboardingApplicationsSuccessAction(result)),
                    catchError(err => of(
                        findUserOnboardingApplicationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledUserOnboardingApplicationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledUserOnboardingApplicationsAction),
            switchMap(action => this.identityService.findPooledUserOnboardingApplications(action.filter, action.page)
                .pipe(
                    map(result => findPooledUserOnboardingApplicationsSuccessAction(result)),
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

    findArchivedUserOnboardingApplications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedUserOnboardingApplicationsAction),
            switchMap(action =>
                this.identityService.findArchivedUserOnboardingApplications(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.page,
                ).pipe(
                    map(result => findArchivedUserOnboardingApplicationsSuccessAction(result)),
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


    findUserOnboardingApplicationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findUserOnboardingApplicationTaskByTaskIdAction),
            switchMap(action => this.identityService.findUserOnboardingApplicationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findUserOnboardingApplicationTaskByTaskIdSuccessAction(task)),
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

    findUserOnboardingApplicationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findUserOnboardingApplicationRecordByRecordIdAction),
            switchMap(action =>
                this.identityService.findUserOnboardingApplicationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findUserOnboardingApplicationRecordByRecordIdSuccessAction(record)),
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

    findPagedUserOnboardingApplications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUserOnboardingApplicationsAction),
            switchMap(action =>
                this.identityService.findPagedUserOnboardingApplications(action.filter, action.page)
                    .pipe(
                        map(result => findPagedUserOnboardingApplicationsSuccessAction(result)),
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


    startUserOnboardingApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startUserOnboardingApplicationTaskAction),
            switchMap(action => this.identityService.startUserOnboardingApplicationTask(action)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-applications/assigned', success.result]);
                        return startUserOnboardingApplicationTaskSuccessAction(success);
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


    completeUserOnboardingApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeUserOnboardingApplicationTaskAction),
            switchMap(action => this.identityService.completeUserOnboardingApplicationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-applications/assigned']);
                        return completeUserOnboardingApplicationTaskSuccessAction(success);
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


    claimUserOnboardingApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimUserOnboardingApplicationTaskAction),
            switchMap(action =>
                this.identityService.claimUserOnboardingApplicationTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/user-application-tasks/assigned']);
                            return claimUserOnboardingApplicationTaskSuccessAction(success);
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

    releaseUserOnboardingApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseUserOnboardingApplicationTaskAction),
            switchMap(action =>
                this.identityService.releaseUserOnboardingApplicationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/user-application-tasks/assigned']);
                            return releaseUserOnboardingApplicationTaskSuccessAction(success);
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


    removeUserOnboardingApplicationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeUserOnboardingApplicationTaskAction),
            switchMap(action => this.identityService.removeUserOnboardingApplicationTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/user-application-tasks/assigned']);
                        return removeUserOnboardingApplicationTaskSuccessAction(success);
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


    updateUserOnboardingApplication$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateUserOnboardingApplicationAction),
            switchMap(action => this.identityService.updateUserOnboardingApplication(action)
                .pipe(
                    concatMap((withdrawal: UserOnboardingApplication) => [
                        updateUserOnboardingApplicationSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectUserOnboardingApplication))),
                    map((latest) => latest[1]),
                    map((request) => findUserOnboardingApplicationByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => of(updateUserOnboardingApplicationErrorAction(err))
                    )
                )
            ),
        ));


    countUserOnboardingApplicationTask = createEffect(() => this.action$.pipe(
        ofType(countUserOnboardingApplicationTaskAction),
        switchMap(action =>
            this.identityService.countUserOnboardingApplicationTask()
                .pipe(
                    map(result => countUserOnboardingApplicationTaskSuccessAction(result)),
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
