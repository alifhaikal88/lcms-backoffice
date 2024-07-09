import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {attachmentFilterReducer, attachmentResultReducer} from "@app/storage/store/storage.reducer";
import {AttachmentFilter, AttachmentResult} from "@app/storage/models/attachment.model";

export const FEATURE_NAME = 'attachment';
export const selectAttachmentState = createFeatureSelector<State, AttachmentState>(FEATURE_NAME);

export const reducers: ActionReducerMap<AttachmentState> = {
    attachments: attachmentResultReducer,
    attachmentFilter: attachmentFilterReducer
};

export interface AttachmentState {
    attachments: AttachmentResult;
    attachmentFilter: AttachmentFilter;
}

export interface State extends AppState {
    attachment: AttachmentState;
}
