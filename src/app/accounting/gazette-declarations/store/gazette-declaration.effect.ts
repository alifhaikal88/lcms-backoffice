import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimGazetteDeclarationTaskAction,
    claimGazetteDeclarationTaskSuccessAction,
    completeGazetteDeclarationTaskAction,
    completeGazetteDeclarationTaskSuccessAction,
    countGazetteDeclarationTaskAction,
    countGazetteDeclarationTaskSuccessAction,
    findArchivedGazetteDeclarationsAction,
    findArchivedGazetteDeclarationsSuccessAction,
    findAssignedGazetteDeclarationsAction,
    findAssignedGazetteDeclarationsSuccessAction,
    findPagedGazetteDeclarationsAction,
    findPagedGazetteDeclarationsSuccessAction,
    findGazetteDeclarationByReferenceNoAction,
    findGazetteDeclarationByReferenceNoErrorAction,
    findGazetteDeclarationByReferenceNoSuccessAction,
    findGazetteDeclarationRecordByRecordIdAction,
    findGazetteDeclarationRecordByRecordIdSuccessAction,
    findGazetteDeclarationTaskByTaskIdAction,
    findGazetteDeclarationTaskByTaskIdSuccessAction,
    findPooledGazetteDeclarationsAction,
    findPooledGazetteDeclarationsSuccessAction,
    releaseGazetteDeclarationTaskAction,
    releaseGazetteDeclarationTaskSuccessAction,
    removeGazetteDeclarationTaskAction,
    removeGazetteDeclarationTaskSuccessAction,
    startGazetteDeclarationTaskAction,
    startGazetteDeclarationTaskSuccessAction,
    updateGazetteDeclarationAction,
    updateGazetteDeclarationSuccessAction,
    findGazetteDeclarationVouchersAction,
    findGazetteDeclarationAccountsAction,
    findGazetteDeclarationAccountsSuccessAction,
    findGazetteDeclarationAccountsErrorAction,
    findGazetteDeclarationVouchersSuccessAction,
    findGazetteDeclarationVouchersErrorAction,
    findGazetteDeclarationTransactionsSuccessAction,
    findGazetteDeclarationTransactionsAction,
    findGazetteDeclarationTransactionsErrorAction,
    addGazetteDeclarationTransactionAction,
    addGazetteDeclarationTransactionSuccessAction,
    addGazetteDeclarationTransactionErrorAction,
    updateGazetteDeclarationTransactionAction,
    updateGazetteDeclarationTransactionSuccessAction,
    updateGazetteDeclarationTransactionErrorAction,
    deleteGazetteDeclarationTransactionAction,
    deleteGazetteDeclarationTransactionSuccessAction,
    deleteGazetteDeclarationTransactionErrorAction,
    findGazetteDeclarationDocumentsAction, findGazetteDeclarationDocumentsSuccessAction,
} from '@app/accounting/gazette-declarations/store/gazette-declaration.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {selectGazetteDeclaration} from "@app/accounting/gazette-declarations/store/gazette-declaration.selector";
import {GazetteDeclaration} from "@app/shared/models/gazette-declaration.model";
import {selectReferralPayment} from "@app/payment/referral-payments/store/referral-payment.selector";
import {Payment} from "@app/shared/models/payment.model";
import {findReferralPaymentByReferenceNoAction} from "@app/payment/referral-payments/store/referral-payment.action";
import {
    findUndisbursedAtm101WithdrawalsAction,
    findUndisbursedAtm101WithdrawalsErrorAction,
    findUndisbursedAtm101WithdrawalsSuccessAction,
    findUndisbursedKwdsWithdrawalsAction,
    findUndisbursedKwdsWithdrawalsErrorAction,
    findUndisbursedKwdsWithdrawalsSuccessAction
} from "@app/payment/partner-payments/store/partner-payment.action";

@Injectable()
export class GazetteDeclarationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private accountingService: AccountingService) {
    }

    findGazetteDeclarationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationByReferenceNoAction),
            switchMap(action => this.accountingService.findGazetteDeclarationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findGazetteDeclarationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findGazetteDeclarationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedGazetteDeclarationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedGazetteDeclarationsAction),
            switchMap(action => this.accountingService.findAssignedGazetteDeclarations(action.filter, action.page)
                .pipe(
                    map(result => findAssignedGazetteDeclarationsSuccessAction(result)),
                    catchError(err => of(
                        findGazetteDeclarationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledGazetteDeclarationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledGazetteDeclarationsAction),
            switchMap(action => this.accountingService.findPooledGazetteDeclarations(action.filter, action.page)
                .pipe(
                    map(result => findPooledGazetteDeclarationsSuccessAction(result)),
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


    findArchivedGazetteDeclarations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedGazetteDeclarationsAction),
            switchMap(action =>
                this.accountingService.findArchivedGazetteDeclarations(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.page
                ).pipe(
                    map(result => findArchivedGazetteDeclarationsSuccessAction(result)),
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

    findGazetteDeclarationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationTaskByTaskIdAction),
            switchMap(action => this.accountingService.findGazetteDeclarationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findGazetteDeclarationTaskByTaskIdSuccessAction(task)),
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

    findGazetteDeclarationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationRecordByRecordIdAction),
            switchMap(action =>
                this.accountingService.findGazetteDeclarationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findGazetteDeclarationRecordByRecordIdSuccessAction(record)),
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

    findPagedGazetteDeclarations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedGazetteDeclarationsAction),
            switchMap(action =>
                this.accountingService.findPagedGazetteDeclarations(action.filter, action.page)
                    .pipe(
                        map(result => findPagedGazetteDeclarationsSuccessAction(result)),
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


    startGazetteDeclarationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startGazetteDeclarationTaskAction),
            switchMap(starter => this.accountingService.startGazetteDeclarationTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/gazette-declarations/workflow/task', success.result]);
                        return startGazetteDeclarationTaskSuccessAction(success);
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


    completeGazetteDeclarationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeGazetteDeclarationTaskAction),
            switchMap(action => this.accountingService.completeGazetteDeclarationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/gazette-declarations/inbox/assigned']);
                        return completeGazetteDeclarationTaskSuccessAction(success);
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


    claimGazetteDeclarationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimGazetteDeclarationTaskAction),
            switchMap(action =>
                this.accountingService.claimGazetteDeclarationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['payment/gazette-declarations/inbox/assigned']);
                            return claimGazetteDeclarationTaskSuccessAction(success);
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

    releaseGazetteDeclarationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseGazetteDeclarationTaskAction),
            switchMap(action =>
                this.accountingService.releaseGazetteDeclarationTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['payment/gazette-declaration-tasks/assigned']);
                            return releaseGazetteDeclarationTaskSuccessAction(success);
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


    removeGazetteDeclarationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeGazetteDeclarationTaskAction),
            switchMap(action => this.accountingService.removeGazetteDeclarationTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['payment/gazette-declaration-tasks/assigned']);
                        return removeGazetteDeclarationTaskSuccessAction(success);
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


    updateGazetteDeclaration$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateGazetteDeclarationAction),
            switchMap(action => this.accountingService.updateGazetteDeclaration(action)
                .pipe(
                    concatMap((gazetteDeclaration: GazetteDeclaration) => [
                        updateGazetteDeclarationSuccessAction(gazetteDeclaration)]),
                    withLatestFrom(this.store.pipe(select(selectGazetteDeclaration))),
                    concatMap(([action, gazetteDeclaration]: [TypedAction<any>, GazetteDeclaration]) => [
                        findGazetteDeclarationByReferenceNoAction({referenceNo: gazetteDeclaration.referenceNo})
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


    countGazetteDeclarationTask = createEffect(() => this.action$.pipe(
        ofType(countGazetteDeclarationTaskAction),
        switchMap(action =>
            this.accountingService.countGazetteDeclarationTask()
                .pipe(
                    map(result => countGazetteDeclarationTaskSuccessAction(result)),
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


    // accounts
    findGazetteDeclarationAccounts$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationAccountsAction),
            switchMap(payment => this.accountingService.findGazetteDeclarationAccounts(payment)
                .pipe(
                    map((result) => findGazetteDeclarationAccountsSuccessAction({accounts: result})),
                    catchError(error => of(findGazetteDeclarationAccountsErrorAction(error))))),
        ));

    // vouchers
    findGazetteDeclarationVouchers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationVouchersAction),
            switchMap(payment => this.accountingService.findGazetteDeclarationVouchers(payment)
                .pipe(
                    map((result) => findGazetteDeclarationVouchersSuccessAction({vouchers: result})),
                    catchError(error => of(findGazetteDeclarationVouchersErrorAction(error))))),
        ));


    // transactions
    findGazetteDeclarationTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationTransactionsAction),
            switchMap(payment => this.accountingService.findGazetteDeclarationTransactions(payment)
                .pipe(
                    map((result) => findGazetteDeclarationTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findGazetteDeclarationTransactionsErrorAction(error))))),
        ));


    addGazetteDeclarationTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addGazetteDeclarationTransactionAction),
            switchMap(action => this.accountingService.addGazetteDeclarationTransaction(action.declaration, action.transaction)
                .pipe(
                    map(success => addGazetteDeclarationTransactionSuccessAction(success)),
                    catchError(error => of(addGazetteDeclarationTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, declaration]: [TypedAction<any>, GazetteDeclaration]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: declaration.referenceNo})
            ])
        ));

    updateGazetteDeclarationTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateGazetteDeclarationTransactionAction),
            switchMap(action => this.accountingService.updateGazetteDeclarationTransaction(action.declaration, action.transaction)
                .pipe(
                    map(success => updateGazetteDeclarationTransactionSuccessAction(success)),
                    catchError(error => of(updateGazetteDeclarationTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, declaration]: [TypedAction<any>, GazetteDeclaration]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: declaration.referenceNo})
            ])
        ));

    deleteGazetteDeclarationTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteGazetteDeclarationTransactionAction),
            switchMap(action => this.accountingService.deleteGazetteDeclarationTransaction(action.declaration, action.transaction)
                .pipe(
                    map(success => deleteGazetteDeclarationTransactionSuccessAction(success)),
                    catchError(error => of(deleteGazetteDeclarationTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, declaration]: [TypedAction<any>, GazetteDeclaration]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: declaration.referenceNo})
            ])
        ));

    // documents
    findGazetteDeclarationDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGazetteDeclarationDocumentsAction),
            switchMap(gazetteDeclaration =>
                this.accountingService.findGazetteDeclarationDocuments(gazetteDeclaration)
                    .pipe(
                        map(result => findGazetteDeclarationDocumentsSuccessAction({documents: result})),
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


    // dormant accounts, vouchers
    // findUndisbursedKwdsWithdrawals$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findUndisbursedKwdsWithdrawalsAction),
    //         switchMap(action => this.withdrawalService.findUndisbursedKwdsWithdrawals(action.cappedAmount)
    //             .pipe(
    //                 map((result) => findUndisbursedKwdsWithdrawalsSuccessAction({withdrawals: result})),
    //                 catchError(error => of(findUndisbursedKwdsWithdrawalsErrorAction(error))))),
    //     ));
    //
    // findUndisbursedAtm101Withdrawals$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findUndisbursedAtm101WithdrawalsAction),
    //         switchMap(action => this.withdrawalService.findUndisbursedAtm101Withdrawals(action.cappedAmount)
    //             .pipe(
    //                 map((result) => findUndisbursedAtm101WithdrawalsSuccessAction({withdrawals: result})),
    //                 catchError(error => of(findUndisbursedAtm101WithdrawalsErrorAction(error))))),
    //     ));
    //

}
