import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {toastSuccessAction} from '@app/shared/store/toast.action';
import {
    findPagedWithdrawalChecklistsAction,
    findPagedWithdrawalChecklistsErrorAction,
    findPagedWithdrawalChecklistsSuccessAction,
    findWithdrawalChecklistByIdAction,
    findWithdrawalChecklistByIdErrorAction,
    findWithdrawalChecklistByIdSuccessAction,
    lookupWithdrawalChecklistsAction,
    lookupWithdrawalChecklistsErrorAction,
    lookupWithdrawalChecklistsSuccessAction,
    navigateToWithdrawalChecklistAction,
    updateWithdrawalChecklistAction,
    updateWithdrawalChecklistErrorAction,
    updateWithdrawalChecklistSuccessAction
} from '@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.action';
import {selectWithdrawalChecklist} from '@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {WithdrawalChecklist} from '@app/shared/models/withdrawal-checklist.model';
import {Router} from '@angular/router';

@Injectable()
export class WithdrawalChecklistEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private withdrawalService: WithdrawalService) {
    }

    findPagedWithdrawalChecklists$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedWithdrawalChecklistsAction),
            switchMap(action => this.withdrawalService.findPagedWithdrawalChecklists(
                action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedWithdrawalChecklistsSuccessAction(result)),
                    catchError(error => of(findPagedWithdrawalChecklistsErrorAction(error)))
                )
            ),
        ));

    lookupWithdrawalChecklists$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupWithdrawalChecklistsAction),
            switchMap(action => this.withdrawalService.lookupWithdrawalChecklists(action.filter)
                .pipe(
                    map((choices) => lookupWithdrawalChecklistsSuccessAction({choices:choices})),
                    catchError(error => of(lookupWithdrawalChecklistsErrorAction(error)))
                )
            ),
        ));

    findWithdrawalChecklistById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalChecklistByIdAction),
            switchMap(action => this.withdrawalService.findWithdrawalChecklistById(action.id)
                .pipe(
                    map((result) => findWithdrawalChecklistByIdSuccessAction(result)),
                    catchError(error => of(findWithdrawalChecklistByIdErrorAction(error))))),
        ));


    updateWithdrawalChecklist$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateWithdrawalChecklistAction),
            switchMap(WithdrawalChecklist => this.withdrawalService.updateWithdrawalChecklist(WithdrawalChecklist)
                .pipe(
                    map(success => updateWithdrawalChecklistSuccessAction(success)),
                    catchError(error => of(updateWithdrawalChecklistErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectWithdrawalChecklist))),
            concatMap(([action, channel]: [TypedAction<any>, WithdrawalChecklist]) => [
                findWithdrawalChecklistByIdAction({id: channel.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'WithdrawalChecklist has been updated',
                    }
                })
            ])
        ));


    navigateToWithdrawalChecklist$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToWithdrawalChecklistAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/withdrawal-checklist/withdrawal-checklists', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
