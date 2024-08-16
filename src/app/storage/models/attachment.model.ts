import {MetaObject} from "@app/shared/models/meta-object.model";
import {PagingConfig} from "@app/shared/models/paging-config.model";

export interface Attachment extends MetaObject{
    id: number;
    documentId: number;
    modelClassName: string;
    fileName: string;
    attachmentName: string;
    attachmentDescription: string;
    inputStream: any;
    imageBase64: any;
    mimeType: any;
    file: File;
}

export interface AttachmentFilter {
    metaObject: MetaObject,
    filter: string,
    pagingConfig: PagingConfig
}

export const initAttachmentFilter: AttachmentFilter =  {
    metaObject: null,
    filter: null,
    pagingConfig: null
}

export interface AttachmentResult extends MetaObject{
    data: Attachment[];
    totalSize: number;
}

export const initAttachment: Attachment = {

    id: null,
    documentId: null,
    modelClassName: null,
    fileName: null,
    attachmentName: null,
    attachmentDescription: null,
    inputStream: null,
    imageBase64: null,
    mimeType: null,
    file: null
};

export const initAttachmentResult: AttachmentResult = {
    data: [], totalSize: 0
}

