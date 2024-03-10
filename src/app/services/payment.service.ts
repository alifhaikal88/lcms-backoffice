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
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {
    Referral, ReferralRecordSummary,
    ReferralRecordSummaryResult, ReferralResult,
    ReferralTaskSummary,
    ReferralTaskSummaryResult
} from "@app/shared/models/referral.model";
import {ReferralTaskStarter} from "@app/shared/models/referral-task-starter.model";
import {ReferralRecipient} from "@app/shared/models/referral-recipient.model";
import {ReferralRecipientTransaction} from "@app/shared/models/referral-recipient-transaction.model";

@Injectable()
export class PaymentService {

    private ENDPOINT_API = `${environment.endpoint}/api/payment`;

    constructor(public http: HttpClient) {
    }


    // =================================================================================================================
    // REFERRAL
    // =================================================================================================================

    findReferralByReferenceNo(referenceNo: string): Observable<Referral> {
        const url = `${this.ENDPOINT_API}/referrals/${referenceNo}`;
        return this.http.get<Referral>(url);
    }

    findAssignedReferrals(filter: string, page: number): Observable<ReferralTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/referrals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ReferralTaskSummaryResult>(url);
    }

    findPooledReferrals(filter: string, page: number): Observable<ReferralTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/referrals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ReferralTaskSummaryResult>(url);
    }

    findRecordReferrals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<ReferralRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/referrals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ReferralRecordSummaryResult>(url);
    }

    findReferralTaskByTaskId(taskId: string): Observable<ReferralTaskSummary> {
        const url = `${this.ENDPOINT_API}/referrals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ReferralTaskSummary>(url);
    }

    findReferralRecordByRecordId(recordId: string): Observable<ReferralRecordSummary> {
        return this.http.get<ReferralRecordSummary>(
            this.ENDPOINT_API + '/referrals/view-record/' + recordId
        );
    }

    findPagedReferrals(filter: string, page: number): Observable<ReferralResult> {
        const url = `${this.ENDPOINT_API}/referrals/referrals?filter=${filter}&page=${page}`;
        return this.http.get<ReferralResult>(url);
    }

    startReferralTask(drafter: ReferralTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeReferralTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseReferralTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimReferralTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeReferralTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateReferral(referral: Referral): Observable<Referral> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}`;
        return this.http.put<Referral>(url, referral);
    }

    queryReferralTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedReferralTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/referrals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledReferralTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/referrals/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // recipients
    findReferralRecipients(referral: Referral): Observable<ReferralRecipient[]> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients`;
        return this.http.get<ReferralRecipient[]>(url);
    }

    addReferralRecipient(referral: Referral, recipient: ReferralRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients`;
        return this.http.post<ApplicationSuccess>(url, recipient);
    }

    updateReferralRecipient(referral: Referral, recipient: ReferralRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients/${recipient.id}`;
        return this.http.put<ApplicationSuccess>(url, recipient);
    }

    deleteReferralRecipient(referral: Referral, recipient: ReferralRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients/${recipient.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // recipients
    findReferralRecipientTransactions(referral: Referral, recipient: ReferralRecipient): Observable<ReferralRecipientTransaction[]> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients`;
        return this.http.get<ReferralRecipientTransaction[]>(url);
    }

    addReferralRecipientTransaction(referral: Referral, recipient: ReferralRecipient, transaction: ReferralRecipientTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients`;
        return this.http.post<ApplicationSuccess>(url, recipient);
    }

    updateReferralRecipientTransaction(referral: Referral, recipient: ReferralRecipient, transaction: ReferralRecipientTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients/${recipient.id}`;
        return this.http.put<ApplicationSuccess>(url, recipient);
    }

    deleteReferralRecipientTransaction(referral: Referral, recipient: ReferralRecipient, transaction: ReferralRecipientTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referrals/${referral.uuid}/referral-recipients/${recipient.id}`;
        return this.http.delete<ApplicationSuccess>(url);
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

