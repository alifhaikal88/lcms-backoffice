import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {Router} from "@angular/router";
import {DashboardService} from "@app/services/dashboard.service";
import {
    findMyUserProfileAction,
    findMyUserProfileErrorAction,
    findMyUserProfileSuccessAction,
    updateMyUserProfileAction,
    updateMyUserProfileErrorAction,
    updateMyUserProfileSuccessAction
} from "@app/dashboard/users/store/user.action";

@Injectable()
export class ApplicationNotificationEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private dashboardService: DashboardService) {
    }

    findMyUserProfle$ = createEffect(() =>
        this.action$.pipe(
            ofType(findMyUserProfileAction),
            switchMap(action => this.dashboardService.findMyUserProfile()
                .pipe(
                    map((result) => findMyUserProfileSuccessAction(result)),
                    catchError(error => of(findMyUserProfileErrorAction(error)))
                )
            )
        )
    );

    updateMyUserProfle$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateMyUserProfileAction),
            switchMap(profile => this.dashboardService.updateMyUserProfile(profile)
                .pipe(
                    map((result) => updateMyUserProfileSuccessAction(result)),
                    catchError(error => of(updateMyUserProfileErrorAction(error)))
                )
            )
        )
    );
}
