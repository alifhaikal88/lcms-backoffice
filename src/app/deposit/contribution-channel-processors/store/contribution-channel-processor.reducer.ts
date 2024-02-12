
import {Action, createReducer, on} from '@ngrx/store';
import {
    ContributionChannelProcessorState,
    initState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {
    findPagedContributionChannelsSuccessAction
} from "@app/deposit/contribution-channels/state/contribution-channel.action";


const reducer = createReducer(
    initState,
    on(findPagedContributionChannelsSuccessAction, (state, result) => {
        return {...state, contributionChannelResult: result};
    }),

);

export function contributionChannelProcessorReducer(state: ContributionChannelProcessorState | undefined, action: Action) {
    return reducer(state, action);
}





// export function collectionUploadResponseReducer(state = initStateChannelCollectionUploadStatus,
//                                                 action): ChannelCollectionUploadStatus & ChannelCollectionUploadResponse {
//     switch (action.type) {
//         case UPLOAD_CHANNEL_COLLECTION:
//             return {...state, isUploading: true, isError: false, isUploaded: false};
//         case UPLOAD_CHANNEL_COLLECTION_SUCCESS:
//             return {
//                 ...state, ...action.payload,
//                 isUploading: false,
//                 isError: false,
//                 isUploaded: true,
//                 totalRecord: action.payload.collectionUploadResponse.totalRecord,
//                 totalAmount: action.payload.collectionUploadResponse.totalAmount,
//             };
//         case UPLOAD_CHANNEL_COLLECTION_ERROR:
//             return {
//                 ...state,
//                 isUploading: false,
//                 isError: true,
//                 errorMsg: action.payload.error.message,
//                 isUploaded: false
//             };
//         case RESET_CHANNEL_UPLOAD_COLLECTION:
//             return {
//                 ...initStateChannelCollectionUploadStatus,
//             };
//         default: {
//             return state;
//         }
//     }
// }

export function recentCollectionUploadLogsReducer(state = [],
                                                  action): ChannelCollectionUpload[] {
    switch (action.type) {
        case FIND_RECENT_CHANNEL_COLLECTION_UPLOADS_SUCCESS:
            return [...action.payload];
        default: {
            return state;
        }
    }
}
export function todayCollectionUploadLogsReducer(state = [],
                                                 action): ChannelCollectionUpload[] {
    switch (action.type) {
        case FIND_TODAY_CHANNEL_COLLECTION_UPLOADS_SUCCESS:
            return [...action.payload];
        default: {
            return state;
        }
    }
}

export function collectionUploadResultReducer(state = initStateChannelCollectionUploadResult,
                                              action): ChannelCollectionUploadResult {
    switch (action.type) {
        case FIND_CHANNEL_COLLECTION_UPLOADS_SUCCESS:
            return action.payload;
        default: {
            return state;
        }
    }
}

export function collectionUploadReducer(state = initStateChannelCollectionUpload,
                                        action): ChannelCollectionUpload {
    switch (action.type) {
        case FIND_CHANNEL_COLLECTION_UPLOAD_BY_BATCH_NO_SUCCESS:
            return action.payload;
        default: {
            return state;
        }
    }
}

export function collectionsByCollectionUploadReducer(state = [], action): Collection[] {
    switch (action.type) {
        case FIND_COLLECTIONS_BY_CHANNEL_COLLECTION_UPLOAD_SUCCESS:
            return action.payload;
        default: {
            return state;
        }
    }
}
