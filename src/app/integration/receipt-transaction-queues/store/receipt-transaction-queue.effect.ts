import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {IntegrationService} from '@app/services/integration.service';
import {
    findReceiptTransactionQueueByUuidAction,
    findReceiptTransactionQueueByUuidErrorAction,
    findReceiptTransactionQueueByUuidSuccessAction,
    findPagedReceiptTransactionQueuesAction,
    findPagedReceiptTransactionQueuesErrorAction,
    findPagedReceiptTransactionQueuesSuccessAction,
} from './receipt-transaction-queue.action';
import {Router} from "@angular/router";

@Injectable()
export class ReceiptTransactionQueueEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private integrationService: IntegrationService) {
    }

    findPagedReceiptTransactionQueue$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedReceiptTransactionQueuesAction),
            switchMap(action => this.integrationService.findPagedReceiptTransactionQueues(
                action.filter,
                action.limit,
                action.page)
                .pipe(
                    map((result) => findPagedReceiptTransactionQueuesSuccessAction(result)),
                    catchError(error => of(findPagedReceiptTransactionQueuesErrorAction(error)))
                )
            )
        ));

    findReceiptTransactionQueueByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReceiptTransactionQueueByUuidAction),
            switchMap(action => this.integrationService.findReceiptTransactionQueueByUuid(action.uuid)
                .pipe(
                    map((result) => findReceiptTransactionQueueByUuidSuccessAction(result)),
                    catchError(error => of(findReceiptTransactionQueueByUuidErrorAction(error))))),
        ));

}
