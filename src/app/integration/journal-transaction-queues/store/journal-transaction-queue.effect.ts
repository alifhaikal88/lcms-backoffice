import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {IntegrationService} from '@app/services/integration.service';
import {
    findJournalTransactionQueueByUuidAction,
    findJournalTransactionQueueByUuidErrorAction,
    findJournalTransactionQueueByUuidSuccessAction,
    findPagedJournalTransactionQueuesAction,
    findPagedJournalTransactionQueuesErrorAction,
    findPagedJournalTransactionQueuesSuccessAction,
} from './journal-transaction-queue.action';
import {Router} from "@angular/router";

@Injectable()
export class JournalTransactionQueueEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private integrationService: IntegrationService) {
    }

    findPagedJournalTransactionQueue$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedJournalTransactionQueuesAction),
            switchMap(action => this.integrationService.findPagedJournalTransactionQueues(
                action.filter,
                action.limit,
                action.page)
                .pipe(
                    map((result) => findPagedJournalTransactionQueuesSuccessAction(result)),
                    catchError(error => of(findPagedJournalTransactionQueuesErrorAction(error)))
                )
            )
        ));

    findJournalTransactionQueueByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findJournalTransactionQueueByUuidAction),
            switchMap(action => this.integrationService.findJournalTransactionQueueByUuid(action.uuid)
                .pipe(
                    map((result) => findJournalTransactionQueueByUuidSuccessAction(result)),
                    catchError(error => of(findJournalTransactionQueueByUuidErrorAction(error))))),
        ));

}
