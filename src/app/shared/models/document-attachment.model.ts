import {MetaObject} from '@app/shared/models/meta-object.model';
import {DocumentType} from '@app/shared/models/document-type.enum';

export interface DocumentAttachment extends MetaObject {
    id?: number;
    file?: File;
    fileName?: string;
    imageBase64?: string;
    mimeType?: string;
    documentType?: DocumentType;
    documentId?: number;
    documentClass?: string;
    remark?: string;
}

export const initDocumentAttachmentsState: DocumentAttachment[] = [];

export const initDocumentAttachmentState: DocumentAttachment = {
    id: null,
    file: "",
    fileName: "",
    imageBase64: "",
    mimeType: "",
    documentType: DocumentType.OTHERS,
};
