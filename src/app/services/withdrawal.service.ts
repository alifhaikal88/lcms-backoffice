import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";

@Injectable()
export class WithdrawalService {

    private ENDPOINT_API = `${environment.endpoint}/api/withdrawal`;

    constructor(public http: HttpClient) {
    }
}
