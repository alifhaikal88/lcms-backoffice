import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {PaymentService} from '@app/services/payment.service';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    addPartnerGarnishmentTransactionAction,
    addPartnerGarnishmentTransactionErrorAction,
    addPartnerGarnishmentTransactionSuccessAction,
    claimPartnerGarnishmentTaskAction,
    claimPartnerGarnishmentTaskSuccessAction,
    completePartnerGarnishmentTaskAction,
    completePartnerGarnishmentTaskSuccessAction,
    countPartnerGarnishmentTaskAction,
    countPartnerGarnishmentTaskSuccessAction,
    deletePartnerGarnishmentTransactionAction,
    deletePartnerGarnishmentTransactionErrorAction,
    deletePartnerGarnishmentTransactionSuccessAction,
    findArchivedPartnerGarnishmentsAction,
    findArchivedPartnerGarnishmentsSuccessAction,
    findAssignedPartnerGarnishmentsAction,
    findAssignedPartnerGarnishmentsSuccessAction,
    findPagedPartnerGarnishmentsAction,
    findPagedPartnerGarnishmentsSuccessAction,
    findPartnerGarnishmentByReferenceNoAction,
    findPartnerGarnishmentByReferenceNoErrorAction,
    findPartnerGarnishmentByReferenceNoSuccessAction,
    findPartnerGarnishmentDocumentsAction,
    findPartnerGarnishmentDocumentsSuccessAction,
    findPartnerGarnishmentRecordByRecordIdAction,
    findPartnerGarnishmentRecordByRecordIdSuccessAction,
    findPartnerGarnishmentTaskByTaskIdAction,
    findPartnerGarnishmentTaskByTaskIdSuccessAction,
    findPartnerGarnishmentTransactionsAction,
    findPartnerGarnishmentTransactionsErrorAction,
    findPartnerGarnishmentTransactionsSuccessAction,
    findPooledPartnerGarnishmentsAction,
    findPooledPartnerGarnishmentsSuccessAction,
    releasePartnerGarnishmentTaskAction,
    releasePartnerGarnishmentTaskSuccessAction,
    removePartnerGarnishmentTaskAction,
    removePartnerGarnishmentTaskSuccessAction,
    startPartnerGarnishmentTaskAction,
    startPartnerGarnishmentTaskSuccessAction,
    updatePartnerGarnishmentAction,
    updatePartnerGarnishmentSuccessAction,
    updatePartnerGarnishmentTransactionAction,
    updatePartnerGarnishmentTransactionErrorAction,
    updatePartnerGarnishmentTransactionSuccessAction,
} from '@app/payment/partner-garnishments/store/partner-garnishment.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {selectPartnerGarnishment} from "@app/payment/partner-garnishments/store/partner-garnishment.selector";
import {PartnerGarnishment} from "@app/shared/models/partner-garnishment.model";

@Injectable()
export class PartnerGarnishmentEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private paymentService: PaymentService) {
    }

    findPartnerGarnishmentByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerGarnishmentByReferenceNoAction),
            switchMap(action => this.paymentService.findPartnerGarnishmentByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findPartnerGarnishmentByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findPartnerGarnishmentByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedPartnerGarnishmentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedPartnerGarnishmentsAction),
            switchMap(action => this.paymentService.findAssignedPartnerGarnishments(action.filter, action.limit, action.page)
                .pipe(
                    map(result => findAssignedPartnerGarnishmentsSuccessAction(result)),
                    catchError(err => of(
                        findPartnerGarnishmentByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledPartnerGarnishmentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledPartnerGarnishmentsAction),
            switchMap(action => this.paymentService.findPooledPartnerGarnishments(action.filter, action.limit, action.page)
                .pipe(
                    map(result => findPooledPartnerGarnishmentsSuccessAction(result)),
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


    findArchivedPartnerGarnishments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedPartnerGarnishmentsAction),
            switchMap(action =>
                this.paymentService.findArchivedPartnerGarnishments(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.limit,
                    action.page
                ).pipe(
                    map(result => findArchivedPartnerGarnishmentsSuccessAction(result)),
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

    findPartnerGarnishmentTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerGarnishmentTaskByTaskIdAction),
            switchMap(action => this.paymentService.findPartnerGarnishmentTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findPartnerGarnishmentTaskByTaskIdSuccessAction(task)),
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

    findPartnerGarnishmentRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerGarnishmentRecordByRecordIdAction),
            switchMap(action =>
                this.paymentService.findPartnerGarnishmentRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findPartnerGarnishmentRecordByRecordIdSuccessAction(record)),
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

    findPagedPartnerGarnishments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPartnerGarnishmentsAction),
            switchMap(action =>
                this.paymentService.findPagedPartnerGarnishments(action.filter, action.limit, action.page)
                    .pipe(
                        map(result => findPagedPartnerGarnishmentsSuccessAction(result)),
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


    startPartnerGarnishmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startPartnerGarnishmentTaskAction),
            switchMap(starter => this.paymentService.startPartnerGarnishmentTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/partner-garnishments/workflow/task', success.result]);
                        return startPartnerGarnishmentTaskSuccessAction(success);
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


    completePartnerGarnishmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completePartnerGarnishmentTaskAction),
            switchMap(action => this.paymentService.completePartnerGarnishmentTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/partner-garnishments/inbox/assigned']);
                        return completePartnerGarnishmentTaskSuccessAction(success);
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


    claimPartnerGarnishmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimPartnerGarnishmentTaskAction),
            switchMap(action =>
                this.paymentService.claimPartnerGarnishmentTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['payment/partner-garnishments/inbox/assigned']);
                            return claimPartnerGarnishmentTaskSuccessAction(success);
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

    releasePartnerGarnishmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releasePartnerGarnishmentTaskAction),
            switchMap(action =>
                this.paymentService.releasePartnerGarnishmentTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['payment/partner-garnishment-tasks/inbox/assigned']);
                            return releasePartnerGarnishmentTaskSuccessAction(success);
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


    removePartnerGarnishmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removePartnerGarnishmentTaskAction),
            switchMap(action => this.paymentService.removePartnerGarnishmentTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['payment/partner-garnishment-tasks/inbox/assigned']);
                        return removePartnerGarnishmentTaskSuccessAction(success);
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


    updatePartnerGarnishment$ = createEffect(() =>
        this.action$.pipe(
            ofType(updatePartnerGarnishmentAction),
            switchMap(action => this.paymentService.updatePartnerGarnishment(action)
                .pipe(
                    concatMap((partnerGarnishment: PartnerGarnishment) => [
                        updatePartnerGarnishmentSuccessAction(partnerGarnishment)]),
                    withLatestFrom(this.store.pipe(select(selectPartnerGarnishment))),
                    concatMap(([action, partnerGarnishment]: [TypedAction<any>, PartnerGarnishment]) => [
                        findPartnerGarnishmentByReferenceNoAction({referenceNo: partnerGarnishment.referenceNo})
                    ]),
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


    countPartnerGarnishmentTask = createEffect(() => this.action$.pipe(
        ofType(countPartnerGarnishmentTaskAction),
        switchMap(action =>
            this.paymentService.countPartnerGarnishmentTask()
                .pipe(
                    map(result => countPartnerGarnishmentTaskSuccessAction(result)),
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


    // transactions
    findPartnerGarnishmentTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerGarnishmentTransactionsAction),
            switchMap(payment => this.paymentService.findPartnerGarnishmentTransactions(payment)
                .pipe(
                    map((result) => findPartnerGarnishmentTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findPartnerGarnishmentTransactionsErrorAction(error))))),
        ));


    addPartnerGarnishmentTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addPartnerGarnishmentTransactionAction),
            switchMap(action => this.paymentService.addPartnerGarnishmentTransaction(action.garnishment, action.transaction)
                .pipe(
                    map(success => addPartnerGarnishmentTransactionSuccessAction(success)),
                    catchError(error => of(addPartnerGarnishmentTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectPartnerGarnishment))),
            concatMap(([action, payment]: [TypedAction<any>, PartnerGarnishment]) => [
                findPartnerGarnishmentByReferenceNoAction({referenceNo: payment.referenceNo})
            ])
        ));

    updatePartnerGarnishmentTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updatePartnerGarnishmentTransactionAction),
            switchMap(action => this.paymentService.updatePartnerGarnishmentTransaction(action.garnishment, action.transaction)
                .pipe(
                    map(success => updatePartnerGarnishmentTransactionSuccessAction(success)),
                    catchError(error => of(updatePartnerGarnishmentTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectPartnerGarnishment))),
            concatMap(([action, payment]: [TypedAction<any>, PartnerGarnishment]) => [
                findPartnerGarnishmentByReferenceNoAction({referenceNo: payment.referenceNo})
            ])
        ));

    deletePartnerGarnishmentTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deletePartnerGarnishmentTransactionAction),
            switchMap(action => this.paymentService.deletePartnerGarnishmentTransaction(action.garnishment, action.transaction)
                .pipe(
                    map(success => deletePartnerGarnishmentTransactionSuccessAction(success)),
                    catchError(error => of(deletePartnerGarnishmentTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectPartnerGarnishment))),
            concatMap(([action, payment]: [TypedAction<any>, PartnerGarnishment]) => [
                findPartnerGarnishmentByReferenceNoAction({referenceNo: payment.referenceNo})
            ])
        ));

    // documents
    findPartnerGarnishmentDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerGarnishmentDocumentsAction),
            switchMap(payment =>
                this.paymentService.findPartnerGarnishmentDocuments(payment)
                    .pipe(
                        map(result => findPartnerGarnishmentDocumentsSuccessAction({documents: result})),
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
