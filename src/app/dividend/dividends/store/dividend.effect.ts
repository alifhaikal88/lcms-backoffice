import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {DividendService} from '@app/services/dividend.service';
import {toastSuccessAction} from '@app/shared/store/toast.action';
import {
    findDividendByUuidAction,
    findDividendByUuidErrorAction,
    findDividendByUuidSuccessAction,
    findPagedDividendsAction,
    findPagedDividendsErrorAction,
    findPagedDividendsSuccessAction,
    navigateToDividendAction,
    updateDividendAction,
    updateDividendErrorAction,
    updateDividendSuccessAction
} from '@app/dividend/dividends/store/dividend.action';
import {selectDividend} from '@app/dividend/dividends/store/dividend.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {Dividend} from '@app/shared/models/dividend.model';
import {Router} from '@angular/router';

@Injectable()
export class DividendEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private dividendService: DividendService) {
    }

    findPagedDividends$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDividendsAction),
            switchMap(action => this.dividendService.findPagedDividends(action.filter, action.page)
                .pipe(
                    map((result) => findPagedDividendsSuccessAction(result)),
                    catchError(error => of(findPagedDividendsErrorAction(error)))
                )
            ),
        ));

    findDividendByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendByUuidAction),
            switchMap(action => this.dividendService.findDividendByUuid(action.uuid)
                .pipe(
                    map((result) => findDividendByUuidSuccessAction(result)),
                    catchError(error => of(findDividendByUuidErrorAction(error))))),
        ));

    navigateToDividend$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToDividendAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/dividend/dividends', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
