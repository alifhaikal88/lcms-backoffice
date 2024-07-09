import {catchError, concatMap, map, mergeMap, switchMap, withLatestFrom} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Observable, of} from "rxjs";
import {Action, select, Store} from "@ngrx/store";
import {AppState} from "@app/core/core.state";
import {
    ADD_ATTACHMENT,
    addAttachmentAction,
    addAttachmentSuccessAction,
    FIND_PAGED_ATTACHMENTS,
    findPagedAttachmentsAction,
    findPagedAttachmentsErrorAction,
    findPagedAttachmentsSuccessAction,
    REMOVE_ATTACHMENT,
    removeAttachmentAction,
    removeAttachmentErrorAction,
    removeAttachmentSuccessAction
} from "@app/storage/store/storage.action";
import {selectAttachmentFilter} from "@app/storage/store/storage.selector";
import {AttachmentService} from "@app/services/attachment.service";
import {
    findPagedCountryCodesAction,
    findPagedCountryCodesErrorAction,
    findPagedCountryCodesSuccessAction,
    removeCountryCodeAction, removeCountryCodeErrorAction, removeCountryCodeSuccessAction,
    saveCountryCodeAction,
    saveCountryCodeErrorAction,
    saveCountryCodeSuccessAction
} from "@app/common/country-codes/store/country-code.action";
import {CountryCode} from "@app/shared/models/country-code.model";
import {toastErrorAction, toastSuccessAction} from "@app/shared/store/toast.action";
import {AttachmentFilter} from "@app/storage/models/attachment.model";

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
                        findPagedCountryCodesAction({filter: '', page: 1}),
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
