import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {toastSuccessAction} from '@app/shared/state/toast.action';
import {
    findPagedProgramsAction,
    findPagedProgramsErrorAction,
    findPagedProgramsSuccessAction,
    lookupProgramsAction, lookupProgramsErrorAction,
    lookupProgramsSuccessAction,
    navigateToProgramAction,
    updateProgramAction,
    updateProgramErrorAction,
    updateProgramSuccessAction
} from '@app/withdrawal/programs/state/program.action';
import {selectProgram} from '@app/withdrawal/programs/state/program.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {Program} from '@app/shared/models/program.model';
import {Router} from '@angular/router';
import {
    findProgramByIdAction,
    findProgramByIdErrorAction,
    findProgramByIdSuccessAction
} from "@app/withdrawal/programs/state/program.action";

@Injectable()
export class ProgramEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private withdrawalService: WithdrawalService) {
    }

    findPagedPrograms$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedProgramsAction),
            switchMap(action => this.withdrawalService.findPagedPrograms(action.filter, action.page)
                .pipe(
                    map((result) => findPagedProgramsSuccessAction(result)),
                    catchError(error => of(findPagedProgramsErrorAction(error)))
                )
            ),
        ));

    lookupPrograms$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupProgramsAction),
            switchMap(action => this.withdrawalService.lookupPrograms(action.filter)
                .pipe(
                    map((choices) => lookupProgramsSuccessAction({choices:choices})),
                    catchError(error => of(lookupProgramsErrorAction(error)))
                )
            ),
        ));

    findProgramById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramByIdAction),
            switchMap(action => this.withdrawalService.findProgramById(action.id)
                .pipe(
                    map((result) => findProgramByIdSuccessAction(result)),
                    catchError(error => of(findProgramByIdErrorAction(error))))),
        ));


    updateProgram$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateProgramAction),
            switchMap(Program => this.withdrawalService.updateProgram(Program)
                .pipe(
                    map(success => updateProgramSuccessAction(success)),
                    catchError(error => of(updateProgramErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectProgram))),
            concatMap(([action, channel]: [TypedAction<any>, Program]) => [
                findProgramByIdAction({id: channel.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Program has been updated',
                    }
                })
            ])
        ));


    navigateToProgram$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToProgramAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/program/programs', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
