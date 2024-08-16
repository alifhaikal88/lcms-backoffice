import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {RemoteEntry} from "@app/shared/models/remote-entry.model";

@Injectable()
export class LfService {

    private ENDPOINT_API: string = environment.endpoint + '/api/lf';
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
}
