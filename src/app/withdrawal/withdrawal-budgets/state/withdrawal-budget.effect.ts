import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {Router} from "@angular/router";
import {
    findWithdrawalBudgetByUuidAction,
    findWithdrawalBudgetByUuidErrorAction,
    findWithdrawalBudgetByUuidSuccessAction,
    findWithdrawalBudgetsAction,
    findWithdrawalBudgetsErrorAction,
    findWithdrawalBudgetsSuccessAction,
    findWithdrawalsAction, findWithdrawalsErrorAction,
    findWithdrawalsSuccessAction
} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.action";

@Injectable()
export class WithdrawalBudgetEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedWithdrawalBudget$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalBudgetsAction),
            switchMap(action => this.withdrawalService.findWithdrawalBudgets(action.year)
                .pipe(
                    map((budgets) => findWithdrawalBudgetsSuccessAction({budgets: budgets})),
                    catchError(error => of(findWithdrawalBudgetsErrorAction(error)))
                )
            )
        ));

    findWithdrawalBudgetByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalBudgetByUuidAction),
            switchMap(action => this.withdrawalService.findWithdrawalBudgetByUuid(action.uuid)
                .pipe(
                    map((budget) => findWithdrawalBudgetByUuidSuccessAction(budget)),
                    catchError(error => of(findWithdrawalBudgetByUuidErrorAction(error))))),
        ));

    // updateWithdrawalBudget$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updateWithdrawalBudgetAction),
    //         switchMap((withdrawalBudget: WithdrawalBudget) => this.withdrawalService.updateWithdrawalBudget(withdrawalBudget)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     updateWithdrawalBudgetSuccessAction(success),
    //                     findPagedWithdrawalBudgetsAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'Business year has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     updateWithdrawalBudgetErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));
// withdrawals

    findWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalsAction),
            switchMap(budget => this.withdrawalService.findWithdrawals(budget)
                .pipe(
                    map((withdrawals) => findWithdrawalsSuccessAction({withdrawals: withdrawals})),
                    catchError(error => of(findWithdrawalsErrorAction(error)))
                )
            )
        ));
}
