import {catchError, map, mergeMap, switchMap, withLatestFrom} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {of} from "rxjs";
import {select, Store} from "@ngrx/store";
import {AppState} from "@app/core/core.state";
import {
    addAttachmentAction,
    addAttachmentSuccessAction,
    findPagedAttachmentsAction,
    findPagedAttachmentsErrorAction,
    findPagedAttachmentsSuccessAction,
    removeAttachmentAction,
    removeAttachmentErrorAction,
    removeAttachmentSuccessAction
} from "@app/storage/store/storage.action";
import {selectAttachmentFilter} from "@app/storage/store/storage.selector";
import {AttachmentService} from "@app/services/attachment.service";
import {
    findPagedCountryCodesAction,
    saveCountryCodeErrorAction
} from "@app/common/country-codes/store/country-code.action";
import {toastErrorAction, toastSuccessAction} from "@app/shared/store/toast.action";

@Injectable()
export class AttachmentEffect {

    findPagedAttachments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedAttachmentsAction),
            switchMap((payload) => this.attachmentService.findPagedAttachments(payload.metaObject, payload.filter, payload.pagingConfig)
                .pipe(
                    map((result) => findPagedAttachmentsSuccessAction( result)),
                    catchError(error => of(findPagedAttachmentsErrorAction(error)))
                )
            )
        ));

    addAttachment$ = createEffect(() =>
        this.action$.pipe(
            ofType(addAttachmentAction),
            switchMap((payload) => this.attachmentService.addAttachment( payload.metaObject,
                payload.attachment)
                .pipe(
                    mergeMap((success) => [
                        addAttachmentSuccessAction( {message: ''}),
                        findPagedCountryCodesAction({filter: '',
                            limit:100,
                            page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Attachment added'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveCountryCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeAttachment$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeAttachmentAction),
            switchMap((payload) => this.attachmentService.deleteAttachment(
                payload.metaObject,
                payload.attachment
            )
                .pipe(
                    withLatestFrom(this.store.pipe(select(selectAttachmentFilter))),
                    mergeMap(([obj, payload]) => [
                        removeAttachmentSuccessAction( {message: ''}),
                        findPagedAttachmentsAction(payload),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Attachment removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeAttachmentErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));
    // ===================================================================================================================
    // REPORT
    // ===================================================================================================================

    constructor(private action$: Actions,
                private store: Store<AppState>,
                private attachmentService: AttachmentService) {
    }
}
