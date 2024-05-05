import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {SequenceGeneratorResult} from "@app/shared/models/sequence-generator.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {environment} from "@app/environments/environment";
import {HttpClient} from "@angular/common/http";
// import {Superset} from '@superset-ui/embedded-sdk';

@Injectable({
    providedIn: 'root'
})
export class SupersetService {

    private ENDPOINT_API: string = environment.endpoint + 'http://localhost:8080';
    private readonly httpOptions: any;

    constructor(public http: HttpClient) {
    }

    /**
     * {
     *   "username": "admin3",
     *   "password": "admin3",
     *   "provider": "db"
     * }
     * * @param requestBody
     */
    login(requestBody:any): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/api/v1/security/login`;
        return this.http.post<ApplicationSuccess>(url, requestBody);
    }

    fetchGuestToken(requestBody:any): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/security/guest_token`;
        return this.http.post<ApplicationSuccess>(url, requestBody);
    }

    // embedChart(containerId: string, chartId: number) {
    //     const superset = Superset.create({
    //         url: 'localhost:8088', // Replace with your Superset URL
    //         protocol: 'http', // or 'https'
    //     });
    //
    //     superset.loadChart(containerId, chartId);
    // }

    // Other methods for embedding dashboards, etc.
}
