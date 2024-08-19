import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {RemoteEntry} from "@app/shared/models/remote-entry.model";
import {RemoteFolderCreator} from "@app/shared/models/remote-folder-creator.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class StorageService {

    private ENDPOINT_API: string = environment.endpoint + '/api/storage';
    private readonly httpOptions: any;

    constructor(public http: HttpClient) {
    }

    // ===================================================================================================================
    // REMOTE FILES
    // ===================================================================================================================

    findRootEntries(): Observable<RemoteEntry[]> {
        const url = `${this.ENDPOINT_API}/root-entries`;
        return this.http.get<RemoteEntry[]>(url);
    }

    findFolderEntries(entry: RemoteEntry): Observable<RemoteEntry[]> {
        const url = `${this.ENDPOINT_API}/folders/${entry.id}/entries`;
        return this.http.get<RemoteEntry[]>(url);
    }

    createFolder(entry: RemoteEntry, creator: RemoteFolderCreator): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/folders/${entry.id}/create-folder`;
        return this.http.post<ApplicationSuccess>(url, creator);
    }

    viewFile(entry: RemoteEntry) {
        const url = `${this.ENDPOINT_API}/entries/${entry.id}/view`;
        return this.http.get(url, {
            responseType: 'arraybuffer' // Important: this ensures the response is handled as a binary file
        });
    }
}
