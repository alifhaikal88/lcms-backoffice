import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {environment} from "@app/environments/environment";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {
    DividendCalculation,
    DividendCalculationRecordSummary,
    DividendCalculationRecordSummaryResult,
    DividendCalculationResult,
    DividendCalculationTaskSummary,
    DividendCalculationTaskSummaryResult
} from "@app/shared/models/dividend-calculation.model";
import {DividendCalculationTaskStarter} from "@app/shared/models/dividend-calculation-task-starter.model";
import {DividendCalculationOption} from "@app/shared/models/dividend-calculation-option.model";
import {DividendCalculationCandidate} from "@app/shared/models/dividend-calculation-candidate.model";
import {DividendCalculationCandidateSummary} from "@app/shared/models/dividend-calculation-candidate-summary.model";
import {DividendCalculationPayoutSummary} from "@app/shared/models/dividend-calculation-payout-summary.model";
import {ContributorAccountCandidateResult} from "@app/shared/models/contributor-account-candidate.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {Dividend, DividendResult} from "@app/shared/models/dividend.model";

@Injectable()
export class DividendService {

    private ENDPOINT_API = `${environment.endpoint}/api/dividend`;

    constructor(public http: HttpClient) {
    }

    // =================================================================================================================
    // CONTRIBUTOR ACCOUNT CANDIDATE
    // =================================================================================================================

    findPagedContributorAccountCandidates(year: number, page: number): Observable<ContributorAccountCandidateResult> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/candidates?year=${year}&page=${page}`;
        return this.http.get<ContributorAccountCandidateResult>(url);
    }

    // =================================================================================================================
    // DIVIDEND CALCULATION
    // =================================================================================================================

    findDividendCalculationByReferenceNo(referenceNo: string): Observable<DividendCalculation> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${referenceNo}`;
        return this.http.get<DividendCalculation>(url);
    }

    findAssignedDividendCalculations(filter: string, page: number): Observable<DividendCalculationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<DividendCalculationTaskSummaryResult>(url);
    }

    findPooledDividendCalculations(filter: string, page: number): Observable<DividendCalculationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<DividendCalculationTaskSummaryResult>(url);
    }

    findArchivedDividendCalculations(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, page: number): Observable<DividendCalculationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/dividend-calculations/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<DividendCalculationRecordSummaryResult>(url);
    }

    findDividendCalculationTaskByTaskId(taskId: string): Observable<DividendCalculationTaskSummary> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/view-task/${taskId}`;
        console.log(url);
        return this.http.get<DividendCalculationTaskSummary>(url);
    }

    findDividendCalculationRecordByRecordId(recordId: string): Observable<DividendCalculationRecordSummary> {
        return this.http.get<DividendCalculationRecordSummary>(
            this.ENDPOINT_API + '/dividend-calculations/view-record/' + recordId
        );
    }

    findPagedDividendCalculations(filter: string, page: number): Observable<DividendCalculationResult> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/dividendCalculations?filter=${filter}&page=${page}`;
        return this.http.get<DividendCalculationResult>(url);
    }

    startDividendCalculationTask(drafter: DividendCalculationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeDividendCalculationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseDividendCalculationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimDividendCalculationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeDividendCalculationTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateDividendCalculation(calculation: DividendCalculation): Observable<DividendCalculation> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}`;
        return this.http.put<DividendCalculation>(url, calculation);
    }

    queryDividendCalculationTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countDividendCalculationTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/task-count`;
        return this.http.get<TaskCount>(url);
    }

    // candidates
    findDividendCalculationCandidates(calculation: DividendCalculation): Observable<DividendCalculationCandidate[]> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-candidates`;
        return this.http.get<DividendCalculationCandidate[]>(url);
    }

    // candidate summary
    findDividendCalculationCandidateSummaries(calculation: DividendCalculation): Observable<DividendCalculationCandidateSummary[]> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-candidate-summaries`;
        return this.http.get<DividendCalculationCandidateSummary[]>(url);
    }

    // payout summary
    findDividendCalculationPayoutSummaries(calculation: DividendCalculation): Observable<DividendCalculationPayoutSummary[]> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-payout-summaries`;
        return this.http.get<DividendCalculationPayoutSummary[]>(url);
    }

    // options
    findDividendCalculationOptions(calculation: DividendCalculation): Observable<DividendCalculationOption[]> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-options`;
        return this.http.get<DividendCalculationOption[]>(url);
    }

    addDividendCalculationOption(calculation: DividendCalculation, option: DividendCalculationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-options`;
        return this.http.post<ApplicationSuccess>(url, option);
    }

    updateDividendCalculationOption(calculation: DividendCalculation, option: DividendCalculationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-options/${option.id}`;
        return this.http.put<ApplicationSuccess>(url, option);
    }

    deleteDividendCalculationOption(calculation: DividendCalculation, option: DividendCalculationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-options/${option.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    runDividendCalculationOption(calculation: DividendCalculation, option: DividendCalculationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-options/${option.id}/run`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    selectDividendCalculationOption(calculation: DividendCalculation, option: DividendCalculationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-calculations/${calculation.uuid}/dividend-calculation-options/${option.id}/select`;
        return this.http.post<ApplicationSuccess>(url, null);
    }


    // business

    // =================================================================================================================
    // DIVIDEND
    // =================================================================================================================

    findPagedDividends(filter: string, page: number): Observable<DividendResult> {
        const url = `${this.ENDPOINT_API}/dividends?filter=${filter}&page=${page}`;
        return this.http.get<DividendResult>(url);
    }

    findDividendByUuid(uuid: string): Observable<Dividend> {
        const url = `${this.ENDPOINT_API}/dividends/${uuid}`;
        return this.http.get<Dividend>(url);
    }

}
