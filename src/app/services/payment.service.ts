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
import {VoucherType} from "@app/shared/models/voucher-type.enum";
import {DisbursementGenerator} from "@app/shared/models/disbursement-generator.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {
    ReferralPayment,
    ReferralPaymentRecordSummary,
    ReferralPaymentRecordSummaryResult,
    ReferralPaymentResult,
    ReferralPaymentTaskSummary,
    ReferralPaymentTaskSummaryResult,
} from "@app/shared/models/referral-payment.model";
import {ReferralPaymentTaskStarter} from "@app/shared/models/referral-payment-task-starter.model";
import {ReferralPaymentRecipient} from "@app/shared/models/referral-payment-recipient.model";
import {Partner, PartnerResult} from "@app/shared/models/partner.model";
import {
    PartnerPayment,
    PartnerPaymentRecordSummary,
    PartnerPaymentRecordSummaryResult,
    PartnerPaymentResult,
    PartnerPaymentTaskSummary,
    PartnerPaymentTaskSummaryResult
} from "@app/shared/models/partner-payment.model";
import {PartnerPaymentTaskStarter} from "@app/shared/models/partner-payment-task-starter.model";
import {SequenceGenerator} from "@app/shared/models/sequence-generator.model";
import {PartnerPaymentWithdrawal} from "@app/shared/models/partner-payment-withdrawal.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {ReferralPaymentRecipientEntry} from "@app/shared/models/referral-payment-recipient-entry.model";
import {PaymentDocument} from "@app/shared/models/payment-document.model";
import {Payment} from "@app/shared/models/payment.model";
import {PaymentTransaction} from "@app/shared/models/payment-transaction.model";
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {PartnerStatementResult} from "@app/shared/models/partner-statement.model";
import {
    PartnerGarnishment,
    PartnerGarnishmentRecordSummary,
    PartnerGarnishmentRecordSummaryResult,
    PartnerGarnishmentResult,
    PartnerGarnishmentTaskSummary,
    PartnerGarnishmentTaskSummaryResult
} from "@app/shared/models/partner-garnishment.model";
import {PartnerGarnishmentTaskStarter} from "@app/shared/models/partner-garnishment-task-starter.model";
import {PartnerGarnishmentDocument} from "@app/shared/models/partner-garnishment-document.model";
import {PartnerGarnishmentTransaction} from "@app/shared/models/partner-garnishment-transaction.model";

@Injectable()
export class PaymentService {

    private ENDPOINT_API = `${environment.endpoint}/api/payment`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // PARTNER
    // ============================================================================================

    findPagedPartners(filter: string, limit: number, page: number): Observable<PartnerResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/partners?filter=${filter}&limit=${limit}&page=${page}`);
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

    // related
    findPagedPartnerStatements(partner: Partner, limit: number, page: number): Observable<PartnerStatementResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/partners/${partner.uuid}/partner-statements?&limit=${limit}&page=${page}`);
        return this.http.get<PartnerStatementResult>(url);
    }

    // =================================================================================================================
    // PARTNER GARNISHMENT
    // =================================================================================================================

    findPartnerGarnishmentByReferenceNo(referenceNo: string): Observable<PartnerGarnishment> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${referenceNo}`;
        return this.http.get<PartnerGarnishment>(url);
    }

    findAssignedPartnerGarnishments(filter: string, limit: number, page: number): Observable<PartnerGarnishmentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<PartnerGarnishmentTaskSummaryResult>(url);
    }

    findPooledPartnerGarnishments(filter: string, limit: number, page: number): Observable<PartnerGarnishmentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<PartnerGarnishmentTaskSummaryResult>(url);
    }

    findArchivedPartnerGarnishments(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<PartnerGarnishmentRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/partner-garnishments/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<PartnerGarnishmentRecordSummaryResult>(url);
    }

    findPartnerGarnishmentTaskByTaskId(taskId: string): Observable<PartnerGarnishmentTaskSummary> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/view-task/${taskId}`;
        console.log(url);
        return this.http.get<PartnerGarnishmentTaskSummary>(url);
    }

    findPartnerGarnishmentRecordByRecordId(recordId: string): Observable<PartnerGarnishmentRecordSummary> {
        return this.http.get<PartnerGarnishmentRecordSummary>(
            this.ENDPOINT_API + '/partner-garnishments/view-record/' + recordId
        );
    }

    findPagedPartnerGarnishments(filter: string, limit: number, page: number): Observable<PartnerGarnishmentResult> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/partner-garnishments?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<PartnerGarnishmentResult>(url);
    }

    startPartnerGarnishmentTask(drafter: PartnerGarnishmentTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completePartnerGarnishmentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releasePartnerGarnishmentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimPartnerGarnishmentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removePartnerGarnishmentTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updatePartnerGarnishment(garnishment: PartnerGarnishment): Observable<PartnerGarnishment> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${garnishment.uuid}`;
        return this.http.put<PartnerGarnishment>(url, garnishment);
    }

    queryPartnerGarnishmentTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countPartnerGarnishmentTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/task-count`;
        return this.http.get<TaskCount>(url);
    }

    findPartnerGarnishmentDocuments(partnerGarnishment: PartnerGarnishment): Observable<PartnerGarnishmentDocument[]> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${partnerGarnishment.uuid}/partner-garnishment-documents`;
        return this.http.get<PartnerGarnishmentDocument[]>(url);
    }

    findPartnerGarnishmentTransactions(partnerGarnishment: PartnerGarnishment): Observable<PartnerGarnishmentTransaction[]> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${partnerGarnishment.uuid}/partner-garnishment-transactions`;
        return this.http.get<PartnerGarnishmentTransaction[]>(url);
    }

    addPartnerGarnishmentTransaction(partnerGarnishment: PartnerGarnishment, transaction: PartnerGarnishmentTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${partnerGarnishment.uuid}/partner-garnishment-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updatePartnerGarnishmentTransaction(partnerGarnishment: PartnerGarnishment, transaction: PartnerGarnishmentTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${partnerGarnishment.uuid}/partner-garnishment-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deletePartnerGarnishmentTransaction(partnerGarnishment: PartnerGarnishment, transaction: PartnerGarnishmentTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-garnishments/${partnerGarnishment.uuid}/partner-garnishment-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // =================================================================================================================
    //  PAYMENT
    // =================================================================================================================

    lookupPayments(filter: string): Observable<Payment[]> {
        const url = `${this.ENDPOINT_API}/payments/lookup?filter=${filter}`;
        return this.http.get<Payment[]>(url);
    }

    findPaymentByUuid(uuid: string): Observable<Payment> {
        const url = `${this.ENDPOINT_API}/payments/${uuid}`;
        return this.http.get<Payment>(url);
    }

    findPaymentByReferenceNo(referenceNo: string): Observable<Payment> {
        const url = `${this.ENDPOINT_API}/payments/${referenceNo}`;
        return this.http.get<Payment>(url);
    }

    updatePayment(payment: Payment): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/payments/${payment.referenceNo}`;
        return this.http.put<ApplicationSuccess>(url, payment);
    }

    findPaymentDocuments(payment: Payment): Observable<PaymentDocument[]> {
        const url = `${this.ENDPOINT_API}/payments/${payment.uuid}/payment-documents`;
        return this.http.get<PaymentDocument[]>(url);
    }

    findPaymentTransactions(payment: Payment): Observable<PaymentTransaction[]> {
        const url = `${this.ENDPOINT_API}/payments/${payment.uuid}/payment-transactions`;
        return this.http.get<PaymentTransaction[]>(url);
    }

    addPaymentTransaction(payment: Payment, transaction: PaymentTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/payments/${payment.uuid}/payment-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updatePaymentTransaction(payment: Payment, transaction: PaymentTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/payments/${payment.uuid}/payment-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deletePaymentTransaction(payment: Payment, transaction: PaymentTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/payments/${payment.uuid}/payment-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // =================================================================================================================
    // PARTNER PAYMENT
    // =================================================================================================================

    findPartnerPaymentByReferenceNo(referenceNo: string): Observable<PartnerPayment> {
        const url = `${this.ENDPOINT_API}/partner-payments/${referenceNo}`;
        return this.http.get<PartnerPayment>(url);
    }

    findAssignedPartnerPayments(filter: string, limit: number, page: number): Observable<PartnerPaymentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/partner-payments/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<PartnerPaymentTaskSummaryResult>(url);
    }

    findPooledPartnerPayments(filter: string, limit: number, page: number): Observable<PartnerPaymentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/partner-payments/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<PartnerPaymentTaskSummaryResult>(url);
    }

    findArchivedPartnerPayments(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<PartnerPaymentRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/partner-payments/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<PartnerPaymentRecordSummaryResult>(url);
    }

    findPartnerPaymentTaskByTaskId(taskId: string): Observable<PartnerPaymentTaskSummary> {
        const url = `${this.ENDPOINT_API}/partner-payments/view-task/${taskId}`;
        console.log(url);
        return this.http.get<PartnerPaymentTaskSummary>(url);
    }

    findPartnerPaymentRecordByRecordId(recordId: string): Observable<PartnerPaymentRecordSummary> {
        return this.http.get<PartnerPaymentRecordSummary>(
            this.ENDPOINT_API + '/partner-payments/view-record/' + recordId
        );
    }

    findPagedPartnerPayments(filter: string, limit: number, page: number): Observable<PartnerPaymentResult> {
        const url = `${this.ENDPOINT_API}/partner-payments/partner-payments?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<PartnerPaymentResult>(url);
    }

    startPartnerPaymentTask(drafter: PartnerPaymentTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-payments/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completePartnerPaymentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-payments/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releasePartnerPaymentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-payments/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimPartnerPaymentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-payments/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removePartnerPaymentTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-payments/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updatePartnerPayment(payment: PartnerPayment): Observable<PartnerPayment> {
        const url = `${this.ENDPOINT_API}/partner-payments/${payment.uuid}`;
        return this.http.put<PartnerPayment>(url, payment);
    }

    queryPartnerPaymentTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/partner-payments/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countPartnerPaymentTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/partner-payments/task-count`;
        return this.http.get<TaskCount>(url);
    }

    // withdrawals
    findPartnerPaymentWithdrawals(payment: PartnerPayment): Observable<PartnerPaymentWithdrawal[]> {
        const url = `${this.ENDPOINT_API}/partner-payments/${payment.uuid}/partner-payment-withdrawals`;
        return this.http.get<PartnerPaymentWithdrawal[]>(url);
    }

    // =================================================================================================================
    // REFERRAL PAYMENT
    // =================================================================================================================

    findReferralPaymentByReferenceNo(referenceNo: string): Observable<ReferralPayment> {
        const url = `${this.ENDPOINT_API}/referral-payments/${referenceNo}`;
        return this.http.get<ReferralPayment>(url);
    }

    findAssignedReferralPayments(filter: string, limit: number, page: number): Observable<ReferralPaymentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/referral-payments/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ReferralPaymentTaskSummaryResult>(url);
    }

    findPooledReferralPayments(filter: string, limit: number, page: number): Observable<ReferralPaymentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/referral-payments/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ReferralPaymentTaskSummaryResult>(url);
    }

    findArchivedReferralPayments(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<ReferralPaymentRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/referral-payments/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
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

    findPagedReferralPayments(filter: string, limit: number, page: number): Observable<ReferralPaymentResult> {
        const url = `${this.ENDPOINT_API}/referral-payments/referral-payments?filter=${filter}&limit=${limit}&page=${page}`;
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

    countReferralPaymentTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/referral-payments/task-count`;
        return this.http.get<TaskCount>(url);
    }

    // recipients
    findReferralPaymentRecipients(payment: ReferralPayment): Observable<ReferralPaymentRecipient[]> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients`;
        return this.http.get<ReferralPaymentRecipient[]>(url);
    }

    findReferralPaymentRecipientEntries(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ReferralPaymentRecipientEntry[]> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients/${recipient.id}/referral-payment-recipient-entries`;
        return this.http.get<ReferralPaymentRecipientEntry[]>(url);
    }

    addReferralPaymentRecipient(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients`;
        return this.http.post<ApplicationSuccess>(url, recipient);
    }

    updateReferralPaymentRecipient(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients/${recipient.id}`;
        return this.http.put<ApplicationSuccess>(url, recipient);
    }

    deleteReferralPaymentRecipient(payment: ReferralPayment, recipient: ReferralPaymentRecipient): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients/${recipient.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    addReferralPaymentRecipientEntry(payment: ReferralPayment, recipient: ReferralPaymentRecipient, entry: ReferralPaymentRecipientEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients/${recipient.id}/referral-payment-recipient-entries`;
        return this.http.post<ApplicationSuccess>(url, entry);
    }

    deleteReferralPaymentRecipientEntry(payment: ReferralPayment, recipient: ReferralPaymentRecipient, entry: ReferralPaymentRecipientEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/referral-payments/${payment.uuid}/referral-payment-recipients/${recipient.id}/referral-payment-recipient-entries/{}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // =================================================================================================================
    //  PAYMENT BUDGET
    // =================================================================================================================

    findPaymentBudgets(month: number, year: number): Observable<PaymentBudget[]> {
        const url = `${this.ENDPOINT_API}/payment-budgets?year=${year}&month=${month}`;
        return this.http.get<PaymentBudget[]>(url);
    }

    findPaymentBudgetByUuid(uuid: string): Observable<PaymentBudget> {
        console.log(uuid);
        const url = `${this.ENDPOINT_API}/payment-budgets/${uuid}`;
        return this.http.get<PaymentBudget>(url);
    }

    findTodayPaymentBudget(): Observable<PaymentBudget> {
        const url = `${this.ENDPOINT_API}/payment-budgets/today`;
        return this.http.get<PaymentBudget>(url);
    }

    findVouchers(budget: PaymentBudget): Observable<Voucher[]> {
        const url = `${this.ENDPOINT_API}/payment-budgets/${budget.uuid}/vouchers`;
        return this.http.get<Voucher[]>(url);
    }


    // ============================================================================================
    // VOUCHER
    // ============================================================================================

    findPagedVouchers(filter: string, limit: number, page: number): Observable<VoucherResult> {
        let url = `${this.ENDPOINT_API}/vouchers?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<VoucherResult>(url);
    }

    findDormantVouchers(declarationDate: Date): Observable<Voucher[]> {
        console.log(`Declared ${declarationDate}`);
        let url = `${this.ENDPOINT_API}/vouchers/dormant-by-date?declarationDate=${formatDate(declarationDate)}`;
        return this.http.get<Voucher[]>(url);
    }

    findVoucherByUuid(uuid: string): Observable<Voucher> {
        let url = `${this.ENDPOINT_API}/vouchers/${uuid}`;
        return this.http.get<Voucher>(url);
    }

    findUndisbursedVouchers(cappedAmount: number, voucherDate: Date, paymentMethod: PaymentMethod, voucherType: VoucherType): Observable<Voucher[]> {
        let url = `${this.ENDPOINT_API}/vouchers/undisbursed?cappedAmount=${cappedAmount}&voucherDate=${formatDate(voucherDate)}&voucherType=${voucherType}&paymentMethod=${paymentMethod}`;
        return this.http.get<Voucher[]>(url);
    }

    cancelVoucher(voucher: Voucher): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/vouchers/${voucher.uuid}/cancel`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    dormantVoucher(voucher: Voucher): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/vouchers/${voucher.uuid}/dormant`;
        return this.http.post<ApplicationSuccess>(url, null);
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

    findDisbursedDisbursementItems(filter: string, limit: number, page: number, fromDate: Date, toDate: Date): Observable<DisbursementItemResult> {
        const fromDateStr = formatDate(fromDate);
        const toDateStr = formatDate(toDate);

        let url = `${this.ENDPOINT_API}/disbursements/disbursement-items?`;
        url += `filter=${filter}&fromDate=${fromDateStr}&toDate=${toDateStr}&limit=${limit}&page=${page}&disbursed=true`;
        return this.http.get<DisbursementItemResult>(url);
    }

    findPagedDisbursedDisbursementItems(filter: string, bankCode: string, fromDate: Date, toDate: Date, paymentMethod: PaymentMethod, limit: number, page: number): Observable<DisbursementItemResult> {

        let url = `${this.ENDPOINT_API}/disbursements/paged-disbursement-items?`;
        url += `filter=${filter}&limit=${limit}&page=${page}`;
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

    processDisbursement(disbursement: Disbursement): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/${disbursement.uuid}/process`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    // sequence

    findSequenceGenerators(): Observable<SequenceGenerator[]> {
        const url = `${this.ENDPOINT_API}/disbursements/settings/sequence-generators`;
        return this.http.get<SequenceGenerator[]>(url);
    }

    updateSequenceGenerators(generators: SequenceGenerator[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/disbursements/settings/sequence-generators`;
        return this.http.post<ApplicationSuccess>(url, generators);
    }
}

