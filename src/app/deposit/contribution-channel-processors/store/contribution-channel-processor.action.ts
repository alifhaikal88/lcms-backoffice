// begin:upload
export const UPLOAD_CONTRIBUTION_CHANNEL = '[ContributionChannelProcessor] Upload channel contribution';
export const UPLOAD_CONTRIBUTION_CHANNEL_SUCCESS = '[ContributionChannelProcessor] Upload channel contribution success';
export const UPLOAD_CONTRIBUTION_CHANNEL_ERROR = '[ContributionChannelProcessor] Upload channel contribution error';
export const RESET_CHANNEL_UPLOAD_CONTRIBUTION = '[ContributionChannelProcessor] Reset Upload channel Contribution ';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads Success';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads Error';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads Success';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads Error';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Channel Contribution Uploads';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Uploads Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Uploads Error';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No Error';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload ';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload Success';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload Error';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Scrub Channel Contribution Upload';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Scrub Channel Contribution Upload Success';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Scrub Channel Contribution Upload Error';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Flush Channel Contribution Upload';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Flush Channel Contribution Upload Success';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Flush Channel Contribution Upload Error';


// upload

export class FindRecentChannelCollectionUploadsAction implements Action {
    readonly type: string = FIND_RECENT_CHANNEL_COLLECTION_UPLOADS;

    constructor() {
    }
}

export class FindRecentChannelCollectionUploadsSuccessAction implements Action {
    readonly type: string = FIND_RECENT_CHANNEL_COLLECTION_UPLOADS_SUCCESS;

    constructor(public payload: ChannelCollectionUpload[]) {
    }
}

export class FindRecentCollectionUploadLogsErrorAction implements Action {
    readonly type: string = FIND_RECENT_CHANNEL_COLLECTION_UPLOADS_ERROR;

    constructor(public payload: ApplicationError) {
    }
}

export class FindTodayChannelCollectionUploadsAction implements Action {
    readonly type: string = FIND_TODAY_CHANNEL_COLLECTION_UPLOADS;

    constructor() {
    }
}

export class FindTodayChannelCollectionUploadsSuccessAction implements Action {
    readonly type: string = FIND_TODAY_CHANNEL_COLLECTION_UPLOADS_SUCCESS;

    constructor(public payload: ChannelCollectionUpload[]) {
    }
}

export class FindTodayCollectionUploadLogsErrorAction implements Action {
    readonly type: string = FIND_TODAY_CHANNEL_COLLECTION_UPLOADS_ERROR;

    constructor(public payload: ApplicationError) {
    }
}

export class FindChannelCollectionUploadsAction implements Action {
    readonly type: string = FIND_CHANNEL_COLLECTION_UPLOADS;

    constructor(public payload: { filter: string, channel: Channel, page: number }) {
    }
}

export class FindCollectionUploadsSuccessAction implements Action {
    readonly type: string = FIND_CHANNEL_COLLECTION_UPLOADS_SUCCESS;

    constructor(public payload: ChannelCollectionUploadResult) {
    }
}

export class FindCollectionUploadsErrorAction implements Action {
    readonly type: string = FIND_CHANNEL_COLLECTION_UPLOADS_ERROR;

    constructor(public payload: ApplicationError) {
    }
}

export class FindChannelCollectionUploadByBatchNoAction implements Action {
    readonly type: string = FIND_CHANNEL_COLLECTION_UPLOAD_BY_BATCH_NO;

    constructor(public payload: { batchNo: string }) {
    }
}

export class FindCollectionUploadByBatchNoSuccessAction implements Action {
    readonly type: string = FIND_CHANNEL_COLLECTION_UPLOAD_BY_BATCH_NO_SUCCESS;

    constructor(public payload: ChannelCollectionUpload) {
    }
}

export class FindCollectionUploadByBatchNoErrorAction implements Action {
    readonly type: string = FIND_CHANNEL_COLLECTION_UPLOAD_BY_BATCH_NO_ERROR;

    constructor(public payload: ApplicationError) {
    }
}

export class FindCollectionsByChannelCollectionUploadAction implements Action {
    readonly type: string = FIND_COLLECTIONS_BY_CHANNEL_COLLECTION_UPLOAD;

    constructor(public payload: { upload: ChannelCollectionUpload }) {
    }
}

export class FindCollectionsByChannelCollectionUploadSuccessAction implements Action {
    readonly type: string = FIND_COLLECTIONS_BY_CHANNEL_COLLECTION_UPLOAD_SUCCESS;

    constructor(public payload: Collection[]) {
    }
}

export class FindCollectionsByChannelCollectionUploadErrorAction implements Action {
    readonly type: string = FIND_COLLECTIONS_BY_CHANNEL_COLLECTION_UPLOAD_ERROR;

    constructor(public payload: ApplicationError) {
    }
}


export class ScrubChannelCollectionUploadAction implements Action {
    readonly type: string = SCRUB_CHANNEL_COLLECTION_UPLOAD;

    constructor(public payload: { upload: ChannelCollectionUpload }) {
    }
}

export class ScrubChannelCollectionUploadSuccessAction implements Action {
    readonly type: string = SCRUB_CHANNEL_COLLECTION_UPLOAD_SUCCESS;

    constructor(public payload: ApplicationSuccess) {
    }
}

export class ScrubChannelCollectionUploadsErrorAction implements Action {
    readonly type: string = SCRUB_CHANNEL_COLLECTION_UPLOAD_ERROR;

    constructor(public payload: ApplicationError) {
    }
}

export class FlushChannelCollectionUploadAction implements Action {
    readonly type: string = FLUSH_CHANNEL_COLLECTION_UPLOAD;

    constructor(public payload: { upload: ChannelCollectionUpload }) {
    }
}

export class FlushChannelCollectionUploadSuccessAction implements Action {
    readonly type: string = FLUSH_CHANNEL_COLLECTION_UPLOAD_SUCCESS;

    constructor(public payload: ApplicationSuccess) {
    }
}

export class FlushChannelCollectionUploadsErrorAction implements Action {
    readonly type: string = FLUSH_CHANNEL_COLLECTION_UPLOAD_ERROR;

    constructor(public payload: ApplicationError) {
    }
}

export class UploadCollectionAction implements Action {
    readonly type: string = UPLOAD_CHANNEL_COLLECTION;

    constructor(public payload: { channelTextFileType: ChannelTextFileType, file: File }) {
    }
}

export class UploadCollectionSuccessAction implements Action {
    readonly type: string = UPLOAD_CHANNEL_COLLECTION_SUCCESS;

    constructor(public payload: { collectionUploadResponse: ChannelCollectionUploadResponse }) {
    }
}

export class UploadCollectionErrorAction implements Action {
    readonly type: string = UPLOAD_CHANNEL_COLLECTION_ERROR;

    constructor(public payload: ApplicationError) {
    }
}
