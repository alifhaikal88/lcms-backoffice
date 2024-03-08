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
    DividendSimulation, DividendSimulationRecordSummary,
    DividendSimulationRecordSummaryResult, DividendSimulationResult, DividendSimulationTaskSummary,
    DividendSimulationTaskSummaryResult
} from "@app/shared/models/dividend-simulation.model";
import {DividendSimulationTaskStarter} from "@app/shared/models/dividend-simulation-task-starter.model";
import {DividendSimulationOption} from "@app/shared/models/dividend-simulation-option.model";

@Injectable()
export class DividendService {

    private ENDPOINT_API = `${environment.endpoint}/api/dividend`;

    constructor(public http: HttpClient) {
    }

    // =================================================================================================================
    // DIVIDEND SIMULATION
    // =================================================================================================================

    findDividendSimulationByReferenceNo(referenceNo: string): Observable<DividendSimulation> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/${referenceNo}`;
        return this.http.get<DividendSimulation>(url);
    }

    findAssignedDividendSimulations(filter: string, page: number): Observable<DividendSimulationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<DividendSimulationTaskSummaryResult>(url);
    }

    findPooledDividendSimulations(filter: string, page: number): Observable<DividendSimulationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<DividendSimulationTaskSummaryResult>(url);
    }

    findRecordDividendSimulations(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<DividendSimulationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/dividend-simulations/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<DividendSimulationRecordSummaryResult>(url);
    }

    findDividendSimulationTaskByTaskId(taskId: string): Observable<DividendSimulationTaskSummary> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/view-task/${taskId}`;
        console.log(url);
        return this.http.get<DividendSimulationTaskSummary>(url);
    }

    findDividendSimulationRecordByRecordId(recordId: string): Observable<DividendSimulationRecordSummary> {
        return this.http.get<DividendSimulationRecordSummary>(
            this.ENDPOINT_API + '/dividend-simulations/view-record/' + recordId
        );
    }

    findPagedDividendSimulations(filter: string, page: number): Observable<DividendSimulationResult> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/dividendSimulations?filter=${filter}&page=${page}`;
        return this.http.get<DividendSimulationResult>(url);
    }

    startDividendSimulationTask(drafter: DividendSimulationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeDividendSimulationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseDividendSimulationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimDividendSimulationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeDividendSimulationTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateDividendSimulation(simulation: DividendSimulation): Observable<DividendSimulation> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/${simulation.uuid}`;
        return this.http.put<DividendSimulation>(url, simulation);
    }

    queryDividendSimulationTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedDividendSimulationTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledDividendSimulationTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // options
    findDividendSimulationOptions(simulation: DividendSimulation): Observable<DividendSimulationOption[]> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/${simulation.uuid}/dividend-simulation-options`;
        return this.http.get<DividendSimulationOption[]>(url);
    }

    addDividendSimulationOption(simulation: DividendSimulation, option: DividendSimulationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/${simulation.uuid}/dividend-simulation-options`;
        return this.http.post<ApplicationSuccess>(url, option);
    }

    updateDividendSimulationOption(simulation: DividendSimulation, option: DividendSimulationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/${simulation.uuid}/dividend-simulation-options/${option.id}`;
        return this.http.put<ApplicationSuccess>(url, option);
    }

    deleteDividendSimulationOption(simulation: DividendSimulation, option: DividendSimulationOption): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dividend-simulations/${simulation.uuid}/dividend-simulation-options/${option.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // business
}
