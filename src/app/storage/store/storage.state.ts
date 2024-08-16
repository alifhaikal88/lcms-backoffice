import {createFeatureSelector} from '@ngrx/store';
import {
    AttachmentFilter,
    AttachmentResult,
    initAttachmentFilter,
    initAttachmentResult
} from "@app/storage/models/attachment.model";

export interface AttachmentState {
    attachments: AttachmentResult;
    attachmentFilter: AttachmentFilter;
}

export const initAttachmentState: AttachmentState = {
    attachments: initAttachmentResult,
    attachmentFilter: initAttachmentFilter,
}

export const ATTACHMENT_FEATURE_NAME = 'attachment';

export const selectAttachmentState = createFeatureSelector<AttachmentState>(
    ATTACHMENT_FEATURE_NAME
);
