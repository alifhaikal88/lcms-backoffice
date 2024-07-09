import {Action, createAction, props} from "@ngrx/store";
import {Attachment, AttachmentFilter, AttachmentResult} from "@app/storage/models/attachment.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {FIND_PAGED_COUNTRY_CODES} from "@app/common/country-codes/store/country-code.action";
export const FIND_PAGED_ATTACHMENTS = '[Attachment] Find Paged Attachments';
export const FIND_PAGED_ATTACHMENTS_SUCCESS = '[Attachment] Find Paged Attachments Success';
export const FIND_PAGED_ATTACHMENTS_ERROR = '[Attachment] Find Paged Attachments Error';
export const ADD_ATTACHMENT = '[Attachment] Add Attachment';
export const ADD_ATTACHMENT_SUCCESS = '[Attachment] Add Attachment Success';
export const ADD_ATTACHMENT_ERROR = '[Attachment] Add Attachment Error';
export const REMOVE_ATTACHMENT = '[Attachment] Remove Attachment';
export const REMOVE_ATTACHMENT_SUCCESS = '[Attachment] Remove Attachment success';
export const REMOVE_ATTACHMENT_ERROR = '[Attachment] Remove Attachment error';


// Find Paged Attachments Actions
export const findPagedAttachmentsAction = createAction(
    FIND_PAGED_ATTACHMENTS,
    props<AttachmentFilter>()
);

export const findPagedAttachmentsSuccessAction = createAction(
    FIND_PAGED_ATTACHMENTS_SUCCESS,
    props<AttachmentResult>()
);

export const findPagedAttachmentsErrorAction = createAction(
    FIND_PAGED_ATTACHMENTS_ERROR,
    props<ApplicationError>()
);

// Add Attachment Actions
export const addAttachmentAction = createAction(
    ADD_ATTACHMENT,
    props<{ metaObject: MetaObject, attachment: Attachment }>()
);

export const addAttachmentSuccessAction = createAction(
    ADD_ATTACHMENT_SUCCESS,
    props<{ message: string }>()
);

export const addAttachmentErrorAction = createAction(
    ADD_ATTACHMENT_ERROR,
    props<ApplicationError>()
);

// Remove Attachment Actions
export const removeAttachmentAction = createAction(
    REMOVE_ATTACHMENT,
    props<{ metaObject: MetaObject, attachment: Attachment }>()
);

export const removeAttachmentSuccessAction = createAction(
    REMOVE_ATTACHMENT_SUCCESS,
    props<{ message: string }>()
);

export const removeAttachmentErrorAction = createAction(
    REMOVE_ATTACHMENT_ERROR,
    props<ApplicationError>()
);



