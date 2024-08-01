import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {Router} from "@angular/router";
import {
    findPagedWithdrawalTrackersAction,
    findPagedWithdrawalTrackersErrorAction,
    findPagedWithdrawalTrackersSuccessAction,
    findWithdrawalTrackerByUuidAction,
    findWithdrawalTrackerByUuidErrorAction,
    findWithdrawalTrackerByUuidSuccessAction
} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.action";

@Injectable()
export class WithdrawalTrackerEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedWithdrawalTracker$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedWithdrawalTrackersAction),
            switchMap(action => this.withdrawalService.findPagedWithdrawalTrackers(
                action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedWithdrawalTrackersSuccessAction(result)),
                    catchError(error => of(findPagedWithdrawalTrackersErrorAction(error)))
                )
            )
        ));

    findWithdrawalTrackerByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalTrackerByUuidAction),
            switchMap(action => this.withdrawalService.findWithdrawalTrackerByUuid(action.uuid)
                .pipe(
                    map((result) => findWithdrawalTrackerByUuidSuccessAction(result)),
                    catchError(error => of(findWithdrawalTrackerByUuidErrorAction(error))))),
        ));
}
