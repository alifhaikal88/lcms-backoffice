import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {
    HajjWithdrawal, HajjWithdrawalRecordSummary,
    HajjWithdrawalRecordSummaryResult, HajjWithdrawalResult, HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult
} from "@app/shared/models/hajj-withdrawal.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {HajjWithdrawalDocument} from "@app/shared/models/hajj-withdrawal-document.model";

@Injectable()
export class WithdrawalService {

    private ENDPOINT_API = `${environment.endpoint}/api/withdrawal`;

    constructor(public http: HttpClient) {
    }

    // =================================================================================================================
    // HAJJ WITHDRAWAL
    // =================================================================================================================

    findHajjWithdrawalByReferenceNo(referenceNo: string): Observable<HajjWithdrawal> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/${referenceNo}`;
        return this.http.get<HajjWithdrawal>(url);
    }

    findAssignedHajjWithdrawals(filter: string, page: number): Observable<HajjWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<HajjWithdrawalTaskSummaryResult>(url);
    }

    findPooledHajjWithdrawals(filter: string, page: number): Observable<HajjWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<HajjWithdrawalTaskSummaryResult>(url);
    }

    findRecordHajjWithdrawals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<HajjWithdrawalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/hajj-withdrawals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<HajjWithdrawalRecordSummaryResult>(url);
    }

    findHajjWithdrawalTaskByTaskId(taskId: string): Observable<HajjWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<HajjWithdrawalTaskSummary>(url);
    }

    findHajjWithdrawalRecordByRecordId(recordId: string): Observable<HajjWithdrawalRecordSummary> {
        return this.http.get<HajjWithdrawalRecordSummary>(
            this.ENDPOINT_API + '/hajj-withdrawals/view-record/' + recordId
        );
    }

    findPagedHajjWithdrawals(filter: string, page: number): Observable<HajjWithdrawalResult> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals?filter=${filter}&page=${page}`;
        return this.http.get<HajjWithdrawalResult>(url);
    }

    findHajjWithdrawalDocuments(withdrawal: HajjWithdrawal): Observable<HajjWithdrawalDocument[]> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/${withdrawal.id}/hajj-withdrawal-documents`;
        return this.http.get<HajjWithdrawalDocument[]>(url);
    }

    startHajjWithdrawalTask(withdrawal: HajjWithdrawal): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, withdrawal);
    }

    completeHajjWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseHajjWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimHajjWithdrawalTask(taskIds: string[]) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/claim-task`;
        return this.http.post(url, JSON.stringify(taskIds));
    }

    removeHajjWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/remove-task/${taskId}`;
        // return this.http.post(url, null);
        return this.http.post(url, remover);
    }

    updateHajjWithdrawal(withdrawal: HajjWithdrawal): Observable<HajjWithdrawal> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<HajjWithdrawal>(url, withdrawal);
    }

    queryHajjWithdrawalTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedHajjWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledHajjWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/count-pooled-task`;
        return this.http.get<number>(url);
    }

    //  documents
    uploadHajjWithdrawalDocument(withdrawal: HajjWithdrawal, file: any): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/${withdrawal.referenceNo}/hajj-withdrawal-documents/upload`;
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post<ApplicationSuccess>(url, formData);
    }

}
