import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";

@Injectable()
export class ReceivableService {

    private ENDPOINT_API = `${environment.endpoint}/api/receivable`;

    constructor(public http: HttpClient) {
    }
}
