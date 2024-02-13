import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {MaintenanceService} from '@app/services/maintenance.service';
import {
    findPagedEventsAction,
    findPagedEventsErrorAction,
    findPagedEventsSuccessAction,
    findEventByCodeAction,
    findEventByCodeErrorAction,
    findEventByCodeSuccessAction,
    updateEventCallbackAction,
    deleteEventCallbackAction,
    addEventCallbackSuccessAction,
    addEventCallbackErrorAction,
    deleteEventCallbackSuccessAction,
    findEventCallbacksErrorAction,
    addEventCallbackAction,
    findEventCallbacksSuccessAction,
    deleteEventCallbackErrorAction,
    updateEventCallbackSuccessAction, updateEventCallbackErrorAction, findEventCallbacksAction,
} from './event.action';
import {Event} from '@app/shared/models/event.model';
import {Router} from "@angular/router";
import {TypedAction} from "@ngrx/store/src/models";
import {selectEvent} from "@app/maintenance/events/state/event.selector";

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


    // callbacks

    findEventCallbacks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEventCallbacksAction),
            switchMap(event => this.maintenanceService.findEventCallbacks(event)
                .pipe(
                    map((result) => findEventCallbacksSuccessAction({callbacks: result})),
                    catchError(error => of(findEventCallbacksErrorAction(error))))),
        ));


    addEventCallback$ = createEffect(() =>
        this.action$.pipe(
            ofType(addEventCallbackAction),
            switchMap(action => this.maintenanceService.addEventCallback(action.event, action.callback)
                .pipe(
                    map(success => addEventCallbackSuccessAction(success)),
                    catchError(error => of(addEventCallbackErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectEvent))),
            concatMap(([action, event]: [TypedAction<any>, Event]) => [
                findEventByCodeAction({code: event.code})
            ])
        ));

    updateEventCallback$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateEventCallbackAction),
            switchMap(action => this.maintenanceService.updateEventCallback(action.event, action.callback)
                .pipe(
                    map(success => updateEventCallbackSuccessAction(success)),
                    catchError(error => of(updateEventCallbackErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectEvent))),
            concatMap(([action, event]: [TypedAction<any>, Event]) => [
                findEventByCodeAction({code: event.code})
            ])
        ));

    deleteEventCallback$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteEventCallbackAction),
            switchMap(action => this.maintenanceService.deleteEventCallback(action.event, action.callback)
                .pipe(
                    map(success => deleteEventCallbackSuccessAction(success)),
                    catchError(error => of(deleteEventCallbackErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectEvent))),
            concatMap(([action, event]: [TypedAction<any>, Event]) => [
                findEventByCodeAction({code: event.code})
            ])
        ));

}
