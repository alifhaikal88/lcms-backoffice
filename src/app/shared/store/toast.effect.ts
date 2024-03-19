import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {MessageService} from 'primeng/api';
import {tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {toastErrorAction, toastErrorWithSummaryAction, toastSuccessAction} from '@app/shared/store/toast.action';

@Injectable()
export class ToastEffects {

    constructor(private action$: Actions,
                private store: Store<AppState>,
                private messageService: MessageService) {
    }

    toastSuccess$ = createEffect(() =>
            this.action$.pipe(
                ofType(toastSuccessAction),
                tap((action) => this.messageService.add(action.payload))
            ),
        {dispatch: false});

    toastError$ = createEffect(() =>
            this.action$.pipe(
                ofType(toastErrorAction),
                tap((action) => this.messageService.add(action.payload))
            ),
        {dispatch: false});

    toastErrorWithSummary$ = createEffect(() =>
            this.action$.pipe(
                ofType(toastErrorWithSummaryAction),
                tap((payload) =>
                    this.store.dispatch(toastErrorAction({
                        payload: {
                            key: 'globalToast',
                            life: 5000,
                            severity: 'warn',
                            summary: payload.summary
                        },
                    })),
                ),
            ),
        {dispatch: false});
}
