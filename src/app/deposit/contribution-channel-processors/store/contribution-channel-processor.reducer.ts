import {Action, createReducer, on} from '@ngrx/store';
import {
    ContributionChannelProcessorState,
    initState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {
    findContributionChannelProcessorByUuidSuccessAction,
    findContributionChannelProcessorLogsSuccessAction,
    findContributionChannelProcessorSummariesSuccessAction,
    findContributionChannelProcessorTransactionsSuccessAction,
    findPagedContributionChannelProcessorsSuccessAction,
    findRecentContributionChannelProcessorsSuccessAction,
    findRejectedContributionsSuccessAction,
    findTodayContributionChannelProcessorsSuccessAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";


const reducer = createReducer(
    initState,
    on(findTodayContributionChannelProcessorsSuccessAction, (state, {processors}) => {
        return {...state, todayContributionChannelProcessors: processors};
    }),
    on(findRecentContributionChannelProcessorsSuccessAction, (state, {processors}) => {
        return {...state, recentContributionChannelProcessors: processors};
    }),
    on(findContributionChannelProcessorByUuidSuccessAction, (state, processor) => {
        return {...state, contributionChannelProcessor: processor};
    }),
    on(findPagedContributionChannelProcessorsSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessorResult: result};
    }),
    on(findRejectedContributionsSuccessAction, (state, {contributions}) => {
        return {...state, rejectedContributions: contributions};
    }),
    on(findContributionChannelProcessorLogsSuccessAction, (state, {logs}) => {
        return {...state, contributionChannelProcessorLogs: logs};
    }),
    on(findContributionChannelProcessorSummariesSuccessAction, (state, {summaries}) => {
        return {...state, contributionChannelProcessorSummaries: summaries};
    }),
    on(findContributionChannelProcessorTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributionChannelProcessorTransactions: transactions};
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
