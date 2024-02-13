import {Injectable} from "@angular/core";
import {Actions} from "@ngrx/effects";
import {Router} from "@angular/router";
import {Store} from "@ngrx/store";
import {DepositService} from "@app/services/deposit.service";

@Injectable()
export class ContributionChannelProcessorEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private depositService: DepositService) {
    }
}

@Effect()
uploadFile$ = this.actions$.pipe(
    ofType(UPLOAD_CHANNEL_COLLECTION),
    map((action: UploadCollectionAction) => action.payload),
    switchMap((payload) =>
        this.collectionService.uploadFile(payload.channelTextFileType, payload.file)
            .pipe(
                switchMap((response: ChannelCollectionUploadResponse) => [
                    new UploadCollectionSuccessAction({collectionUploadResponse: response}),
                ]),
                catchError(err => {
                    console.warn(`err`, err);
                    return [new HttpError(err), new UploadCollectionErrorAction(err)];
                })
            )
    )
);

@Effect()
findRecentChannelCollectionUploads: Observable<Action> = this.actions$.pipe(
    ofType(FIND_RECENT_CHANNEL_COLLECTION_UPLOADS),
    map((action: FindRecentChannelCollectionUploadsAction) => action),
    switchMap(() =>
        this.collectionService.findRecentChannelCollectionUploads()
            .pipe(
                map(result => new FindRecentChannelCollectionUploadsSuccessAction(result)),
                catchError(err => [new HttpError(err)])
            )
    )
);

@Effect()
findTodayChannelCollectionUploads: Observable<Action> = this.actions$.pipe(
    ofType(FIND_TODAY_CHANNEL_COLLECTION_UPLOADS),
    map((action: FindTodayChannelCollectionUploadsAction) => action),
    switchMap(() =>
        this.collectionService.findTodayChannelCollectionUploads()
            .pipe(
                map(result => new FindTodayChannelCollectionUploadsSuccessAction(result)),
                catchError(err => [new HttpError(err)])
            )
    )
);

@Effect()
findChannelCollectionUploads: Observable<Action> = this.actions$.pipe(
    ofType(FIND_CHANNEL_COLLECTION_UPLOADS),
    map((action: FindChannelCollectionUploadsAction) => action.payload),
    switchMap(payload =>
        this.collectionService.findChannelCollectionUploads(payload.filter, payload.channel, payload.page)
            .pipe(
                map(result => new FindCollectionUploadsSuccessAction(result)),
                catchError(err => [new HttpError(err)])
            )
    )
);

@Effect()
findChannelCollectionUploadByBatchNo: Observable<Action> = this.actions$.pipe(
    ofType(FIND_CHANNEL_COLLECTION_UPLOAD_BY_BATCH_NO),
    map((action: FindChannelCollectionUploadByBatchNoAction) => action.payload),
    switchMap(payload =>
        this.collectionService.findChannelCollectionUploadByBatchNo(payload.batchNo)
            .pipe(
                map(result => new FindCollectionUploadByBatchNoSuccessAction(result)),
                catchError(err => [new HttpError(err)])
            )
    )
);

@Effect()
findCollectionsByChannelCollectionUpload: Observable<Action> = this.actions$.pipe(
    ofType(FIND_COLLECTIONS_BY_CHANNEL_COLLECTION_UPLOAD),
    map((action: FindCollectionsByChannelCollectionUploadAction) => action.payload),
    switchMap(payload =>
        this.collectionService.findCollectionsByChannelCollectionUpload(payload.upload)
            .pipe(
                map(result => new FindCollectionsByChannelCollectionUploadSuccessAction(result)),
                catchError(err => [new HttpError(err)])
            )
    )
);

@Effect()
scrubChannelCollectionUpload: Observable<Action> = this.actions$.pipe(
    ofType(SCRUB_CHANNEL_COLLECTION_UPLOAD),
    map((action: ScrubChannelCollectionUploadAction) => action.payload),
    switchMap(payload =>
        this.collectionService.scrubChannelCollectionUpload(payload.upload)
            .pipe(
                map(result => new ScrubChannelCollectionUploadSuccessAction(result)),
                tap(() => this.router.navigate(['/collection/channel-collection-uploads/search'])),
                catchError(err => [new HttpError(err)])
            )
    )
);

@Effect()
flushChannelCollectionUpload: Observable<Action> = this.actions$.pipe(
    ofType(FLUSH_CHANNEL_COLLECTION_UPLOAD),
    map((action: FlushChannelCollectionUploadAction) => action.payload),
    switchMap(payload =>
        this.collectionService.flushChannelCollectionUpload(payload.upload)
            .pipe(
                map(result => new FlushChannelCollectionUploadSuccessAction(result)),
                catchError(err => [new HttpError(err)])
            ),
    ),
    withLatestFrom(this.store.pipe(select(selectChannelCollectionUpload))),
    mergeMap(([action, upload]: [Action, ChannelCollectionUpload]) => [new FindCollectionsByChannelCollectionUploadAction({upload: upload})]),
    catchError(err => of(new HttpError(err)))
);
\
