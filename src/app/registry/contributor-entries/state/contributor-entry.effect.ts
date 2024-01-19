import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {ClaimService} from '@app/services/claim.service';
import {
    findContributorStatementsSuccessAction,
    findPagedContributorEntriesAction,
    findPagedContributorEntriesErrorAction,
    findPagedContributorEntriesSuccessAction,
} from './contributor-entry.action';
import {Router} from "@angular/router";

@Injectable()
export class ContributorEntryEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private claimService: ClaimService) {
    }

    findPagedContributorEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorEntriesAction),
            switchMap(action => this.claimService.findPagedContributorEntries(action.filter, action.page)
                .pipe(
                    map((result) => findPagedContributorEntriesSuccessAction(result)),
                    catchError(error => of(findPagedContributorEntriesErrorAction(error)))
                )
            )
        ));

    // projection

    findContributorStatements$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorStatementsAction),
            switchMap(() => this.claimService.findContributorStatements()
                .pipe(
                    map((result) => findContributorStatementsSuccessAction({statements: result})),
                    catchError(error => of(findMyContributorStatementsErrorAction(error))))),
        ));


}
