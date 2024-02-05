import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Contributor, ContributorResult} from "@app/shared/models/contributor.model";
import {environment} from "@app/environments/environment";
import {
    ContributorJournal, ContributorJournalRecordSummary, ContributorJournalRecordSummaryResult,
    ContributorJournalResult,
    ContributorJournalTaskSummary, ContributorJournalTaskSummaryResult
} from "@app/shared/models/contributor-journal.model";
import {ContributorJournalEntry} from "@app/shared/models/contributor-journal-entry.model";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {BankCode, BankCodeResult} from "@app/shared/models/bank-code.model";
import {ContributionCode, ContributionCodeResult} from "@app/shared/models/contribution-code.model";

@Injectable()
export class RegistryService {

    private ENDPOINT_API = `${environment.endpoint}/api/registry`;

    constructor(public http: HttpClient) {
    }


    // ============================================================================================
    // CONTRIBUTION CODE
    // ============================================================================================

    findPagedContributionCodes(filter: string, page: number): Observable<ContributionCodeResult> {
        const url = `${this.ENDPOINT_API}/contribution-codes?filter=${filter}&page=${page}`;
        return this.http.get<ContributionCodeResult>(url);
    }

    findContributionCodeById(id: number): Observable<ContributionCode> {
        const url = `${this.ENDPOINT_API}/contribution-codes/${id}`;
        return this.http.get<ContributionCode>(url);
    }

    findContributionCodeByCode(code: string): Observable<ContributionCode> {
        const url = `${this.ENDPOINT_API}/contribution-codes/${code}`;
        return this.http.get<ContributionCode>(url);
    }

    findContributionCodes(filter: string): Observable<ContributionCode[]> {
        const url = `${this.ENDPOINT_API}/contribution-codes?filter=${filter}`;
        return this.http.get<ContributionCode[]>(url);
    }

    saveContributionCode(contributionCode: ContributionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-codes`;
        return this.http.post<ApplicationSuccess>(url, contributionCode);
    }

    updateContributionCode(contributionCode: ContributionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-codes/${contributionCode.id}`;
        return this.http.put<ApplicationSuccess>(url, contributionCode);
    }

    removeContributionCode(contributionCode: ContributionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-codes/${contributionCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // CONTRIBUTOR
    // ============================================================================================

    findPagedContributors(filter: string, page: number): Observable<ContributorResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors?filter=${filter}&page=${page}`);
        return this.http.get<ContributorResult>(url);
    }

    findContributorById(id: number): Observable<Contributor> {
        const url = `${this.ENDPOINT_API}/contributors/${id}`;
        return this.http.get<Contributor>(url);
    }

    findContributorByUuid(uuid: string): Observable<Contributor> {
        const url = `${this.ENDPOINT_API}/contributors/${uuid}`;
        return this.http.get<Contributor>(url);
    }

    saveContributor(contributor: Contributor): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors`;
        return this.http.post<ApplicationSuccess>(url, contributor);
    }

    updateContributor(contributor: Contributor): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.id}`;
        return this.http.put<ApplicationSuccess>(url, contributor);
    }

    // =================================================================================================================
    // CONTRIBUTOR JOURNAL
    // =================================================================================================================

    findContributorJournalByReferenceNo(referenceNo: string): Observable<ContributorJournal> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${referenceNo}`;
        return this.http.get<ContributorJournal>(url);
    }

    findAssignedContributorJournals(filter: string, page: number): Observable<ContributorJournalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-journals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ContributorJournalTaskSummaryResult>(url);
    }

    findPooledContributorJournals(filter: string, page: number): Observable<ContributorJournalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-journals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ContributorJournalTaskSummaryResult>(url);
    }

    findRecordContributorJournals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<ContributorJournalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contributor-journals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributorJournalRecordSummaryResult>(url);
    }

    findContributorJournalTaskByTaskId(taskId: string): Observable<ContributorJournalTaskSummary> {
        const url = `${this.ENDPOINT_API}/contributor-journals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ContributorJournalTaskSummary>(url);
    }

    findContributorJournalRecordByRecordId(recordId: string): Observable<ContributorJournalRecordSummary> {
        return this.http.get<ContributorJournalRecordSummary>(
            this.ENDPOINT_API + '/contributor-journals/view-record/' + recordId
        );
    }

    findPagedContributorJournals(filter: string, page: number): Observable<ContributorJournalResult> {
        const url = `${this.ENDPOINT_API}/contributor-journals/contributorJournals?filter=${filter}&page=${page}`;
        return this.http.get<ContributorJournalResult>(url);
    }

    startContributorJournalTask(journal: ContributorJournal): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/start-task`;
        return this.http.post<ApplicationSuccess>(url, journal);
    }

    completeContributorJournalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributorJournalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributorJournalTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeContributorJournalTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributorJournal(journal: ContributorJournal): Observable<ContributorJournal> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}`;
        return this.http.put<ContributorJournal>(url, journal);
    }

    queryContributorJournalTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedContributorJournalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/contributor-journals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledContributorJournalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/contributor-journals/count-pooled-task`;
        return this.http.get<number>(url);
    }

    //  entry
    findContributorJournalEntries(journal: ContributorJournal): Observable<ContributorJournalEntry[]> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entrys`;
        return this.http.get<ContributorJournalEntry[]>(url);
    }

    addContributorJournalEntry(journal: ContributorJournal, entry: ContributorJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entrys`;
        return this.http.post<ApplicationSuccess>(url, entry);
    }

    updateContributorJournalEntry(journal: ContributorJournal, entry: ContributorJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entrys/${entry.id}`;
        return this.http.put<ApplicationSuccess>(url, entry);
    }

    deleteContributorJournalEntry(journal: ContributorJournal, entry: ContributorJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entrys/${entry.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business
}
