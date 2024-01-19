import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from "@app/environments/environment";
import {URL} from "url";
import {atob} from "buffer";

@Injectable()
export class UtilityService {

    private ENDPOINT_API: string = environment.endpoint + '/api/utility';

    constructor(public http: HttpClient) {
    }

    // =============================================================================================
    // PRIVATE METHOD
    // =============================================================================================

    static createBlob = (b64Data, contentType = '', sliceSize = 512) => {
        const byteCharacters = atob(b64Data);
        const byteArrays = [];

        for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
            const slice = byteCharacters.slice(offset, offset + sliceSize);

            const byteNumbers = new Array(slice.length);
            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }
        return new Blob(byteArrays, {type: contentType});
    };

    static viewAttachment(attachment) {
        const blobUrl = URL.createObjectURL(this.createBlob(attachment.imageBase64, attachment.mimeType));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = attachment.fileName;
        link.target = '_blank';
        link.click();
    }

}
