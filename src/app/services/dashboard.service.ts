import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Dashboard} from '../shared/models/dashboard-model';
import {environment} from "@app/environments/environment";

@Injectable()
export class DashboardService {

    private ENDPOINT_API = `${environment.endpoint}/api/dashboard`;

    constructor(public http: HttpClient) {
    }

    getDashboard(): Observable<Dashboard> {
        console.log('getDashboard');
        const url = `${this.ENDPOINT_API}/dashboard`;
        return this.http.get<Dashboard>(url);
    }
}
