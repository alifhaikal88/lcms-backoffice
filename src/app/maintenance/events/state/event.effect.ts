import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {MaintenanceService} from '@app/services/maintenance.service';
import {
    findPagedEventsAction,
    findPagedEventsErrorAction,
    findPagedEventsSuccessAction,
    findEventByCodeAction,
    findEventByCodeErrorAction,
    findEventByCodeSuccessAction,
    findEventsAction,
    findEventsErrorAction,
    findEventsSuccessAction,
    removeEventAction,
    removeEventErrorAction,
    removeEventSuccessAction,
    saveEventAction,
    saveEventErrorAction,
    saveEventSuccessAction,
    updateEventAction,
    updateEventErrorAction,
    updateEventSuccessAction
} from './event.action';
import {Event} from '@app/shared/models/event.model';
import {Router} from "@angular/router";

@Injectable()
export class EventEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private maintenanceService: MaintenanceService) {
    }

    findPagedEvent$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEventsAction),
            switchMap(action => this.maintenanceService.findPagedEvents(action.filter, action.page)
                .pipe(
                    map((result) => findPagedEventsSuccessAction(result)),
                    catchError(error => of(findPagedEventsErrorAction(error)))
                )
            )
        ));

    findEventByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEventByCodeAction),
            switchMap(action => this.maintenanceService.findEventByCode(action.code)
                .pipe(
                    map((result) => findEventByCodeSuccessAction(result)),
                    catchError(error => of(findEventByCodeErrorAction(error))))),
        ));
}
