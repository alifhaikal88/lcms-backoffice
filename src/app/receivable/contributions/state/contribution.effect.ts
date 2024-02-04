import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {ReceivableService} from '@app/services/receivable.service';
import {toastSuccessAction} from '@app/shared/state/toast.action';
import {
    findPagedContributionsAction,
    findPagedContributionsErrorAction,
    findPagedContributionsSuccessAction,
    navigateToContributionAction,
    updateContributionAction,
    updateContributionErrorAction,
    updateContributionSuccessAction
} from '@app/receivable/contributions/state/contribution.action';
import {selectContribution} from '@app/receivable/contributions/state/contribution.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {Contribution} from '@app/shared/models/contribution.model';
import {Router} from '@angular/router';
import {
    findContributionByIdAction,
    findContributionByIdErrorAction,
    findContributionByIdSuccessAction
} from "@app/receivable/contributions/state/contribution.action";

@Injectable()
export class ContributionEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private receivableService: ReceivableService) {
    }

    findPagedContributions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionsAction),
            switchMap(action => this.receivableService.findPagedContributions(action.filter, action.page)
                .pipe(
                    map((result) => findPagedContributionsSuccessAction(result)),
                    catchError(error => of(findPagedContributionsErrorAction(error)))
                )
            ),
        ));

    findContributionById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionByIdAction),
            switchMap(action => this.receivableService.findContributionById(action.id)
                .pipe(
                    map((result) => findContributionByIdSuccessAction(result)),
                    catchError(error => of(findContributionByIdErrorAction(error))))),
        ));


    updateContribution$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionAction),
            switchMap(Contribution => this.receivableService.updateContribution(Contribution)
                .pipe(
                    map(success => updateContributionSuccessAction(success)),
                    catchError(error => of(updateContributionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContribution))),
            concatMap(([action, contribution]: [TypedAction<any>, Contribution]) => [
                findContributionByIdAction({id: contribution.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Contribution has been updated',
                    }
                })
            ])
        ));


    navigateToContribution$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToContributionAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/contribution/contributions', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
