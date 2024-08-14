import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {RegistryService} from '@app/services/registry.service';
import {Router} from '@angular/router';
import {
    findContributionInstructionByIdAction,
    findContributionInstructionByIdErrorAction,
    findContributionInstructionByIdSuccessAction,
    findPagedContributionInstructionsAction,
    findPagedContributionInstructionsErrorAction,
    findPagedContributionInstructionsSuccessAction,
    navigateToContributionInstructionAction,
} from "@app/registry/contribution-instructions/store/contribution-instruction.action";

@Injectable()
export class ContributionInstructionEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private registryService: RegistryService) {
    }

    findPagedContributionInstructions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionInstructionsAction),
            switchMap(action => this.registryService.findPagedContributionInstructions(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedContributionInstructionsSuccessAction(result)),
                    catchError(error => of(findPagedContributionInstructionsErrorAction(error)))
                )
            ),
        ));

    // findContributionInstructionById$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findContributionInstructionByIdAction),
    //         switchMap(action => this.registryService.findContributionInstructionById(action.id)
    //             .pipe(
    //                 map((result) => findContributionInstructionByIdSuccessAction(result)),
    //                 catchError(error => of(findContributionInstructionByIdErrorAction(error))))),
    //     ));

    navigateToContributionInstruction$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToContributionInstructionAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/contribution-instructions/contributionInstructions', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
