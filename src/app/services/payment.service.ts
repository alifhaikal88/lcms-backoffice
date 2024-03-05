import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {environment} from "@app/environments/environment";
import {Voucher, VoucherResult} from "@app/shared/models/voucher.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {Disbursement, DisbursementResult} from "@app/shared/models/disbursement.model";
import {formatDate} from "@app/utils";
import {DisbursementItem, DisbursementItemResult} from "@app/shared/models/disbursement-item.model";
import {map} from "rxjs/operators";
import {DisbursementStatus} from "@app/shared/models/disbursement-status.enum";
import {VoucherType} from "@app/shared/models/voucher-type.enum";
import {DisbursementGenerator} from "@app/shared/models/disbursement-generator.model";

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

    findUndisbursedVouchers(filter: string, paymentMethod: PaymentMethod, voucherType: VoucherType): Observable<Voucher[]> {
        let url = `${this.ENDPOINT_API}/vouchers/undisbursed?filter=${filter}&paymentMethod=${paymentMethod}&voucherType=${voucherType}`;
        return this.http.get<Voucher[]>(url);
    }

    // =================================================================================================================
    // DISBURSEMENT
    // =================================================================================================================

    findPagedDisbursements(filter: string,
                           paymentMethod: PaymentMethod,
                           fromDate: Date, toDate: Date,
                           page: number): Observable<DisbursementResult> {
        const url = `${this.ENDPOINT_API}/disbursements`;
        return this.http.get<DisbursementResult>(url, {
            params: {
                'filter': filter ? filter : '',
                'paymentMethod': PaymentMethod[paymentMethod],
                'fromDate': formatDate(fromDate),
                'toDate': formatDate(toDate),
                'page': page ? page.toString() : '',
            }
        });
    }

    findDisbursementByUuid(uuid: string): Observable<Disbursement> {
        const url = `${this.ENDPOINT_API}/disbursements/${uuid}`;
        return this.http.get<Disbursement>(url);
    }

    findDisbursementItems(disbursement: Disbursement): Observable<DisbursementItem[]> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}/disbursement-items`;
        return this.http.get<DisbursementItem[]>(url);
    }

    findDisbursedDisbursementItems(filter: string, page: number, fromDate: Date, toDate: Date): Observable<DisbursementItemResult> {
        const fromDateStr = formatDate(fromDate);
        const toDateStr = formatDate(toDate);

        let url = `${this.ENDPOINT_API}/disbursements/disbursement-items?`;
        url += `filter=${filter}&fromDate=${fromDateStr}&toDate=${toDateStr}&page=${page}&disbursed=true`;
        return this.http.get<DisbursementItemResult>(url);
    }

    findPagedDisbursedDisbursementItems(filter: string, bankCode: string, fromDate: Date, toDate: Date, paymentMethod: PaymentMethod, page: number): Observable<DisbursementItemResult> {

        let url = `${this.ENDPOINT_API}/disbursements/paged-disbursement-items?`;
        url += `filter=${filter}&page=${page}`;
        if (paymentMethod) url += `&paymentMethod=${paymentMethod}`; else url += `&paymentMethod=`;
        if (fromDate) url += `&fromDate=${formatDate(fromDate)}`; else url += `&fromDate=`;
        if (toDate) url += `&toDate=${formatDate(toDate)}`; else url += `&toDate=`;
        if (bankCode) url += `&bankCode=${bankCode}`; else url += `&bankCode=`;
        return this.http.get<DisbursementItemResult>(url);
    }

    findDisbursementItemsByDisbursementNo(filter: string): Observable<DisbursementItem[]> {
        let url = `${this.ENDPOINT_API}/disbursements/disbursement-items?`;
        url += `filter=${filter}`;
        return this.http.get<DisbursementItem[]>(url);
    }

    findDisbursementItemsByCriteria(filter: string, fromDate: Date, toDate: Date): Observable<DisbursementItem[]> {
        let url = `${this.ENDPOINT_API}/disbursements/disbursement-items?`;
        url += `filter=${filter}`;
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<DisbursementItem[]>(url);
    }

    updateDisbursement(disbursement: Disbursement) {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}`;
        return this.http.put(url, disbursement);
    }

    removeDisbursement(disbursement: Disbursement): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    addDisbursementItem(disbursement: Disbursement, item: DisbursementItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}/disbursement-items`;
        return this.http.post<ApplicationSuccess>(url, item);
    }

    updateDisbursementItem(disbursement: Disbursement, item: DisbursementItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}/disbursement-items`;
        return this.http.put<ApplicationSuccess>(url, item);
    }

    deleteDisbursementItem(disbursement: Disbursement, item: DisbursementItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}/disbursement-items/${item.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    reimburseDisbursement(uuid: string, disbursementItems: DisbursementItem[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${uuid}/reimburse`;
        return this.http.post<ApplicationSuccess>(url, disbursementItems);
    }

    generateDisbursement(generator: DisbursementGenerator): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/generate`;
        return this.http.post<ApplicationSuccess>(url, generator);
    }

    generateDisbursementItemNextDisbursementNo(disbursement: Disbursement, item: DisbursementItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}/disbursement-items/${item.id}/generate-next-disbursement-no`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    downloadEftTextFile(uuid: string, encrypted: boolean): Observable<any> {
        const url = `${this.ENDPOINT_API}/disbursements/${uuid}/download?encrypted=${encrypted}`;
        return this.http.get(url, {
            observe: 'response',
            responseType: 'blob'
        }).pipe(
            map(res => {
                return {
                    filename: res.headers.get('File-Name'),
                    blob: new Blob([res.body])
                };
            })
        );
    }

    //
    // findSequenceGenerators(): Observable<SequenceGenerator[]> {
    //     const url = `${this.ENDPOINT_API}/disbursements/settings/sequence-generators`;
    //     return this.http.get<SequenceGenerator[]>(url);
    // }
    //
    // updateSequenceGenerators(generators: SequenceGenerator[]): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/disbursements/settings/sequence-generators`;
    //     return this.http.post<ApplicationSuccess>(url, generators);
    // }
}

