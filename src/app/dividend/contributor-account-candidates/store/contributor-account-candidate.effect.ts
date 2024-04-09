import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {Router} from "@angular/router";
import {
    findPagedContributorAccountCandidatesAction,
    findPagedContributorAccountCandidatesErrorAction,
    findPagedContributorAccountCandidatesSuccessAction
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.action";
import {DividendService} from "@app/services/dividend.service";

@Injectable()
export class ContributorAccountCandidateEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private dividendService: DividendService) {
    }

    findPagedContributorAccountCandidates$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorAccountCandidatesAction),
            switchMap(action => this.dividendService.findPagedContributorAccountCandidates(action.year, action.page)
                .pipe(
                    map((result) => findPagedContributorAccountCandidatesSuccessAction(result)),
                    catchError(error => of(findPagedContributorAccountCandidatesErrorAction(error)))
                )
            )
        ));
}
