import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {toastSuccessAction} from '@app/shared/state/toast.action';
import {
    findWithdrawalByIdAction,
    findWithdrawalByIdErrorAction,
    findWithdrawalByIdSuccessAction,
    findWithdrawalByUuidAction,
    findWithdrawalByUuidErrorAction,
    findWithdrawalByUuidSuccessAction,
    findPagedWithdrawalsAction,
    findPagedWithdrawalsErrorAction,
    findPagedWithdrawalsSuccessAction,
    lookupWithdrawalsAction,
    lookupWithdrawalsErrorAction,
    lookupWithdrawalsSuccessAction,
    updateWithdrawalAction,
    updateWithdrawalErrorAction,
    updateWithdrawalSuccessAction
} from '@app/withdrawal/withdrawals/state/withdrawal.action';
import {selectWithdrawal} from '@app/withdrawal/withdrawals/state/withdrawal.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {Withdrawal} from '@app/shared/models/withdrawal.model';
import {Router} from '@angular/router';

@Injectable()
export class WithdrawalEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private withdrawalService: WithdrawalService) {
    }

    // findPagedWithdrawals$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findPagedWithdrawalsAction),
    //         switchMap(action => this.withdrawalService.findPagedWithdrawals(action.filter, action.page)
    //             .pipe(
    //                 map((result) => findPagedWithdrawalsSuccessAction(result)),
    //                 catchError(error => of(findPagedWithdrawalsErrorAction(error)))
    //             )
    //         ),
    //     ));

    lookupPagedWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupWithdrawalsAction),
            switchMap(action => this.withdrawalService.lookupWithdrawals(action.filter)
                .pipe(
                    map((choices) => lookupWithdrawalsSuccessAction({choices: choices})),
                    catchError(error => of(lookupWithdrawalsErrorAction(error)))
                )
            ),
        ));

    // findWithdrawalById$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findWithdrawalByIdAction),
    //         switchMap(action => this.withdrawalService.findWithdrawalById(action.id)
    //             .pipe(
    //                 map((result) => findWithdrawalByIdSuccessAction(result)),
    //                 catchError(error => of(findWithdrawalByIdErrorAction(error))))),
    //     ));
    //
    // findWithdrawalByUuid$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findWithdrawalByUuidAction),
    //         switchMap(action => this.withdrawalService.findWithdrawalByUuid(action.uuid)
    //             .pipe(
    //                 map((result) => findWithdrawalByUuidSuccessAction(result)),
    //                 catchError(error => of(findWithdrawalByUuidErrorAction(error))))),
    //     ));

    updateWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateWithdrawalAction),
            switchMap(Withdrawal => this.withdrawalService.updateWithdrawal(Withdrawal)
                .pipe(
                    map(success => updateWithdrawalSuccessAction(success)),
                    catchError(error => of(updateWithdrawalErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectWithdrawal))),
            concatMap(([action, withdrawal]: [TypedAction<any>, Withdrawal]) => [
                findWithdrawalByIdAction({id: withdrawal.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Withdrawal has been updated',
                    }
                })
            ])
        ));
}
