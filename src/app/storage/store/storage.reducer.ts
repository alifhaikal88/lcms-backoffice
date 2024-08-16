import {findPagedAttachmentsAction, findPagedAttachmentsSuccessAction} from "@app/storage/store/storage.action";
import {Action, createReducer, on} from "@ngrx/store";
import {AttachmentState, initAttachmentState} from "@app/storage/store/storage.state";


const reducer = createReducer(
    initAttachmentState,
    on(findPagedAttachmentsSuccessAction, (state, result) => {
        return {...state, attachments: result};
    }),
    on(findPagedAttachmentsAction, (state, result) => {
        var result1 = {...state, attachmentFilter: result};
        console.log(result1)
        return result1;
    }),
);

export function attachmentReducers(state: AttachmentState | undefined, action: Action) {
    return reducer(state, action);
}
