import {Action, createReducer, on} from '@ngrx/store';
import {
    VoucherState,
    initState
} from "@app/payment/vouchers/store/voucher.state";
import {
    findVoucherByUuidSuccessAction,
    findPagedVouchersSuccessAction,
} from "@app/payment/vouchers/store/voucher.action";


const reducer = createReducer(
    initState,
    on(findVoucherByUuidSuccessAction, (state, processor) => {
        return {...state, voucher: processor};
    }),
    on(findPagedVouchersSuccessAction, (state, result) => {
        return {...state, voucherResult: result};
    }),
);

export function voucherReducer(state: VoucherState | undefined, action: Action) {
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
