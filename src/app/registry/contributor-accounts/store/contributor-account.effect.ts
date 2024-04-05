import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {RegistryService} from '@app/services/registry.service';
import {
    findContributorAccountByUuidAction,
    findContributorAccountByUuidErrorAction,
    findContributorAccountByUuidSuccessAction,
    findContributorAccountMonthlyClosingBalancesAction,
    findContributorAccountMonthlyClosingBalancesErrorAction,
    findContributorAccountMonthlyClosingBalancesSuccessAction,
    findContributorAccountYearlyClosingBalancesAction,
    findContributorAccountYearlyClosingBalancesErrorAction,
    findContributorAccountYearlyClosingBalancesSuccessAction,
    findCurrentContributorAccountEntriesAction,
    findCurrentContributorAccountEntriesErrorAction,
    findCurrentContributorAccountEntriesSuccessAction,
    findDormantContributorAccountsAction, findDormantContributorAccountsErrorAction,
    findDormantContributorAccountsSuccessAction,
    findPagedContributorAccountsAction,
    findPagedContributorAccountsErrorAction,
    findPagedContributorAccountsSuccessAction,
    findPredormantContributorAccountsAction,
    findPredormantContributorAccountsErrorAction,
    findPredormantContributorAccountsSuccessAction,
    findYearlyContributorAccountEntriesAction,
    findYearlyContributorAccountEntriesErrorAction,
    findYearlyContributorAccountEntriesSuccessAction,
    lookupContributorAccountsAction,
    lookupContributorAccountsErrorAction,
    lookupContributorAccountsSuccessAction,
} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {Router} from "@angular/router";

@Injectable()
export class ContributorAccountEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorAccountsAction),
            switchMap(action => this.registryService.findPagedContributorAccounts(action.filter, action.page)
                .pipe(
                    map((result) => findPagedContributorAccountsSuccessAction(result)),
                    catchError(error => of(findPagedContributorAccountsErrorAction(error)))
                )
            )
        ));

    findPredormantContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPredormantContributorAccountsAction),
            switchMap(action => this.registryService.findPredormantContributorAccounts()
                .pipe(
                    map((result) => findPredormantContributorAccountsSuccessAction({accounts: result})),
                    catchError(error => of(findPredormantContributorAccountsErrorAction(error)))
                )
            )
        ));

    findDormantContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDormantContributorAccountsAction),
            switchMap(action => this.registryService.findDormantContributorAccounts()
                .pipe(
                    map((result) => findDormantContributorAccountsSuccessAction({accounts: result})),
                    catchError(error => of(findDormantContributorAccountsErrorAction(error)))
                )
            )
        ));

    lookupContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributorAccountsAction),
            switchMap(action => this.registryService.lookupContributorAccounts(action.filter)
                .pipe(
                    map((choices) => lookupContributorAccountsSuccessAction({choices: choices})),
                    catchError(error => of(lookupContributorAccountsErrorAction(error))))),
        ));

    findContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountByUuidAction),
            switchMap(action => this.registryService.findContributorAccountByUuid(action.uuid)
                .pipe(
                    map((result) => findContributorAccountByUuidSuccessAction(result)),
                    catchError(error => of(findContributorAccountByUuidErrorAction(error))))),
        ));

    // current entries
    findCurrentContributorAccountEntries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findCurrentContributorAccountEntriesAction),
            switchMap(account => this.registryService.findCurrentContributorAccountEntries(account)
                .pipe(
                    map((entries) => findCurrentContributorAccountEntriesSuccessAction({entries: entries})),
                    catchError(error => of(findCurrentContributorAccountEntriesErrorAction(error)))
                )
            )
        ));

    // yearly entries
    findYearlyContributorAccountEntries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findYearlyContributorAccountEntriesAction),
            switchMap(action => this.registryService.findYearlyContributorAccountEntries(action.year, action.account)
                .pipe(
                    map((entries) => findYearlyContributorAccountEntriesSuccessAction({entries: entries})),
                    catchError(error => of(findYearlyContributorAccountEntriesErrorAction(error)))
                )
            )
        ));


    // yearly/monthly balances

    findContributorAccountMonthlyClosingBalances$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountMonthlyClosingBalancesAction),
            switchMap(account => this.registryService.findContributorAccountMonthlyClosingBalancesAction(account)
                .pipe(
                    map((balances) => findContributorAccountMonthlyClosingBalancesSuccessAction({balances: balances})),
                    catchError(error => of(findContributorAccountMonthlyClosingBalancesErrorAction(error)))
                )
            )
        ));


    findContributorAccountYearlyClosingBalances$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountYearlyClosingBalancesAction),
            switchMap(account => this.registryService.findContributorAccountYearlyClosingBalancesAction(account)
                .pipe(
                    map((balances) => findContributorAccountYearlyClosingBalancesSuccessAction({balances: balances})),
                    catchError(error => of(findContributorAccountYearlyClosingBalancesErrorAction(error)))
                )
            )
        ));


}
