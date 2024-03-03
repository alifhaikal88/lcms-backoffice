import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {environment} from "@app/environments/environment";
import {Voucher, VoucherResult} from "@app/shared/models/voucher.model";

@Injectable()
export class PaymentService {

    private ENDPOINT_API = `${environment.endpoint}/api/payment`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // VOUCHER
    // ============================================================================================

    findPagedVouchers(filter: string, page: number): Observable<VoucherResult> {
        let url = `${this.ENDPOINT_API}/vouchers?filter=${filter}&page=${page}`;
        return this.http.get<VoucherResult>(url);
    }

    findVoucherByUuid(uuid: string): Observable<Voucher> {
        let url = `${this.ENDPOINT_API}/vouchers/${uuid}`;
        return this.http.get<Voucher>(url);
    }
}

