import {AttachmentFilter, AttachmentResult, initAttachmentFilter} from "@app/storage/models/attachment.model";
import {FIND_PAGED_ATTACHMENTS, FIND_PAGED_ATTACHMENTS_SUCCESS} from "@app/storage/store/storage.action";


export function attachmentResultReducer(state = {data: [], totalSize: 0},
                                               action): AttachmentResult {
    switch (action.type) {
        case FIND_PAGED_ATTACHMENTS_SUCCESS:
            return {
                data: [...action.payload.data],
                totalSize: action.payload.totalSize
            };
        default: {
            return state;
        }
    }
}

export function attachmentFilterReducer(state = initAttachmentFilter,
                                               action): AttachmentFilter {
    switch (action.type) {
        case FIND_PAGED_ATTACHMENTS:
            return action.payload;
        default: {
            return state;
        }
    }
}

