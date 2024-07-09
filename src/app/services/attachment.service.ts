import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from "@app/environments/environment";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {PagingConfig} from "@app/shared/models/paging-config.model";
import {Attachment, AttachmentResult} from "@app/storage/models/attachment.model";

@Injectable()
export class AttachmentService {
    private ATTACHMENT_API: string = environment.endpoint + '/api/common/attachments';

    constructor(public http: HttpClient) {
    }

    findPagedAttachments(metaObject: MetaObject, filter: string, paging: PagingConfig): Observable<AttachmentResult> {
        const url = `${this.ATTACHMENT_API}/${metaObject.id}/${metaObject.className}/attachment?` +
            `filter=${filter}&page=${paging.page}&limit=${paging.limit}`;
        return this.http.get<AttachmentResult>(url);
    }

    addAttachment(metaObject: MetaObject, attachment: Attachment): Observable<AttachmentResult> {
        const url = `${this.ATTACHMENT_API}/${metaObject.id}/${metaObject.className}/upload-attachment`;
        const formData = new FormData();
        formData.append('attachmentModel', JSON.stringify(attachment));
        formData.append("file", attachment.file);
        return this.http.post<AttachmentResult>(url, formData);
    }

    deleteAttachment(metaObject: MetaObject, attachment: Attachment) {
        const url = `${this.ATTACHMENT_API}/${metaObject.id}/attachment/${attachment.id}`;
        return this.http.delete(url);
    }

}
