import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {RegistryService} from '@app/services/registry.service';
import {
    findContributionInstructionsAction,
    findContributionInstructionsErrorAction,
    findContributionInstructionsSuccessAction,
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
    findPagedContributorAccountAuditsAction,
    findPagedContributorAccountAuditsErrorAction,
    findPagedContributorAccountAuditsSuccessAction,
    findPagedContributorAccountsAction,
    findPagedContributorAccountsErrorAction,
    findPagedContributorAccountsSuccessAction,
    findPagedDormantContributorAccountsAction,
    findPagedDormantContributorAccountsErrorAction,
    findPagedDormantContributorAccountsSuccessAction,
    findPagedPredormantContributorAccountsAction,
    findPagedPredormantContributorAccountsErrorAction,
    findPagedPredormantContributorAccountsSuccessAction,
    findWithdrawalsAction,
    findWithdrawalsErrorAction,
    findWithdrawalsSuccessAction,
    findYearlyContributorAccountEntriesAction,
    findYearlyContributorAccountEntriesErrorAction,
    findYearlyContributorAccountEntriesSuccessAction,
    lookupContributorAccountsAction,
    lookupContributorAccountsErrorAction,
    lookupContributorAccountsSuccessAction,
    reviseContributorAccountAction,
    reviseContributorAccountErrorAction,
    reviseContributorAccountSuccessAction,
} from '@app/registry/contributor-accounts/store/contributor-account.action';
import {Router} from "@angular/router";
import {TypedAction} from "@ngrx/store/src/models";
import {toastSuccessAction} from "@app/shared/store/toast.action";
import {selectContributorAccount} from "@app/registry/contributor-accounts/store/contributor-account.selector";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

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
            switchMap(action => this.registryService.findPagedContributorAccounts(
                action.filter,
                action.accountStatus,
                action.limit,
                action.page)
                .pipe(
                    map((result) => findPagedContributorAccountsSuccessAction(result)),
                    catchError(error => of(findPagedContributorAccountsErrorAction(error)))
                )
            )
        ));

    findPagedPredormantContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPredormantContributorAccountsAction),
            switchMap(action => this.registryService.findPagedPredormantContributorAccounts(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedPredormantContributorAccountsSuccessAction(result)),
                    catchError(error => of(findPagedPredormantContributorAccountsErrorAction(error)))
                )
            )
        ));

    findPagedDormantContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDormantContributorAccountsAction),
            switchMap(action => this.registryService.findPagedDormantContributorAccounts(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedDormantContributorAccountsSuccessAction(result)),
                    catchError(error => of(findPagedDormantContributorAccountsErrorAction(error)))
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


    // withdrawals
    findWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalsAction),
            switchMap(account => this.registryService.findWithdrawals(account)
                .pipe(
                    map((withdrawals) => findWithdrawalsSuccessAction({withdrawals: withdrawals})),
                    catchError(error => of(findWithdrawalsErrorAction(error)))
                )
            )
        ));

    // instructions
    findContributionInstructions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionInstructionsAction),
            switchMap(account => this.registryService.findContributionInstructions(account)
                .pipe(
                    map((contributionInstructions) => findContributionInstructionsSuccessAction({instructions: contributionInstructions})),
                    catchError(error => of(findContributionInstructionsErrorAction(error)))
                )
            )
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

    // audit
    findPagedContributorAccountAudits$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorAccountAuditsAction),
            switchMap(action => this.registryService.findPagedContributorAccountAudits(
                action.fromDate,
                action.toDate,
                action.account,
                action.limit,
                action.page)
                .pipe(
                    map((result) => findPagedContributorAccountAuditsSuccessAction(result)),
                    catchError(error => of(findPagedContributorAccountAuditsErrorAction(error))))),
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


    // dummy revise
    reviseContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(reviseContributorAccountAction),
            switchMap(ContributorAccount => this.registryService.reviseContributorAccount(ContributorAccount)
                .pipe(
                    map(success => reviseContributorAccountSuccessAction(success)),
                    catchError(error => of(reviseContributorAccountErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccount))),
            concatMap(([action, contributorAccount]: [TypedAction<any>, ContributorAccount]) => [
                findContributorAccountByUuidAction({uuid: contributorAccount.uuid || ''}),
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'ContributorAccount has been revised',
                    }
                })
            ])
        ));
}
