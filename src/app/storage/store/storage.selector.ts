import {createSelector} from '@ngrx/store';
import {selectAttachmentState} from "@app/storage/store/storage.state";

export const selectAttachments = createSelector(selectAttachmentState, state => state.attachments);
export const selectAttachmentFilter = createSelector(selectAttachmentState, state => state.attachmentFilter);
