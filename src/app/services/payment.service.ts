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
import {VoucherType} from "@app/shared/models/voucher-type.enum";
import {DisbursementGenerator} from "@app/shared/models/disbursement-generator.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {
    ReferralPayment, ReferralPaymentRecordSummary,
    ReferralPaymentRecordSummaryResult, ReferralPaymentResult,
    ReferralPaymentTaskSummary,
    ReferralPaymentTaskSummaryResult,
} from "@app/shared/models/referral-payment.model";
import {ReferralPaymentTaskStarter} from "@app/shared/models/referral-payment-task-starter.model";
import {ReferralPaymentRecipient} from "@app/shared/models/referral-payment-recipient.model";
import {
    ReferralPaymentRecipientTransaction,
} from "@app/shared/models/referral-payment-recipient-transaction.model";
import {Partner, PartnerResult} from "@app/shared/models/partner.model";

@Injectable()
export class PaymentService {

    private ENDPOINT_API = `${environment.endpoint}/api/payment`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // PARTNER
    // ============================================================================================

    findPagedPartners(filter: string, page: number): Observable<PartnerResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/partners?filter=${filter}&page=${page}`);
        return this.http.get<PartnerResult>(url);
    }

    lookupPartners(filter: string): Observable<Partner[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/partners/lookup?filter=${filter}`);
        return this.http.get<Partner[]>(url);
    }

    findPartnerById(id: number): Observable<Partner> {
        const url = `${this.ENDPOINT_API}/partners/${id}`;
        return this.http.get<Partner>(url);
    }

    findPartnerByUuid(uuid: string): Observable<Partner> {
        const url = `${this.ENDPOINT_API}/partners/${uuid}`;
        return this.http.get<Partner>(url);
    }

    savePartner(partner: Partner): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partners`;
        return this.http.post<ApplicationSuccess>(url, partner);
    }

    updatePartner(partner: Partner): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partners/${partner.uuid}`;
        return this.http.put<ApplicationSuccess>(url, partner);
    }

    // =================================================================================================================
    // REFERRAL PAYMENT
    // =================================================================================================================

    findReferralPaymentByReferenceNo(referenceNo: string): Observable<ReferralPayment> {
        const url = `${this.ENDPOINT_API}/referral-payments/${referenceNo}`;
        return this.http.get<ReferralPayment>(url);
    }

    findAssignedReferralPayments(filter: string, page: number): Observable<ReferralPaymentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/referral-payments/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ReferralPaymentTaskSummaryResult>(url);
    }

    findPooledReferralPayments(filter: string, page: number): Observable<ReferralPaymentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/referral-payments/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ReferralPaymentTaskSummaryResult>(url);
    }

    findRecordReferralPayments(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<ReferralPaymentRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/referral-payments/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ReferralPaymentRecordSummaryResult>(url);
    }

    findReferralPaymentTaskByTaskId(taskId: string): Observable<ReferralPaymentTaskSummary> {
        const url = `${this.ENDPOINT_API}/referral-payments/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ReferralPaymentTaskSummary>(url);
    }

    findReferralPaymentRecordByRecordId(recordId: string): Observable<ReferralPaymentRecordSummary> {
        return this.http.get<ReferralPaymentRecordSummary>(
            this.ENDPOINT_API + '/referral-payments/view-record/' + recordId
        );
    }

    findPagedReferralPayments(filter: string, page: number): Observable<ReferralPaymentResult> {
        const url = `${this.ENDPOINT_API}/referral-payments/referral-payments?filter=${filter}&page=${page}`;
        return this.http.get<ReferralPaymentResult>(url);
    }

    startReferralPaymentTask(drafter: ReferralPaymentTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeReferralPaymentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseReferralPaymentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimReferralPaymentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeReferralPaymentTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateReferralPayment(payment: ReferralPayment): Observable<ReferralPayment> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}`;
        return this.http.put<ReferralPayment>(url, payment);
    }

    queryReferralPaymentTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedReferralPaymentTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/referral-payments/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledReferralPaymentTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/referral-payments/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // recipients
    findReferralPaymentRecipients(payment: ReferralPayment): Observable<ReferralPaymentRecipient[]> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients`;
        return this.http.get<ReferralPaymentRecipient[]>(url);
    }

    addReferralPaymentRecipient(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients`;
        return this.http.post<ApplicationSuccess>(url, recipient);
    }

    updateReferralPaymentRecipient(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients/${recipient.id}`;
        return this.http.put<ApplicationSuccess>(url, recipient);
    }

    deleteReferralPaymentRecipient(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients/${recipient.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // recipients
    findReferralPaymentRecipientTransactions(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ReferralPaymentRecipientTransaction[]> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients`;
        return this.http.get<ReferralPaymentRecipientTransaction[]>(url);
    }

    addReferralPaymentRecipientTransaction(payment: ReferralPayment, recipient: ReferralPaymentRecipient, transaction: ReferralPaymentRecipientTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients`;
        return this.http.post<ApplicationSuccess>(url, recipient);
    }

    updateReferralPaymentRecipientTransaction(payment: ReferralPayment, recipient: ReferralPaymentRecipient, transaction: ReferralPaymentRecipientTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients/${recipient.id}`;
        return this.http.put<ApplicationSuccess>(url, recipient);
    }

    deleteReferralPaymentRecipientTransaction(payment: ReferralPayment, recipient: ReferralPaymentRecipient, transaction: ReferralPaymentRecipientTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/payment-recipients/${recipient.id}`;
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

