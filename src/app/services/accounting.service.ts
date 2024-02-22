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
import {ContributionCode, ContributionCodeResult} from "@app/shared/models/contribution-code.model";
import {
    ContributorRevision, ContributorRevisionRecordSummary,
    ContributorRevisionRecordSummaryResult, ContributorRevisionResult, ContributorRevisionTaskSummary,
    ContributorRevisionTaskSummaryResult
} from "@app/shared/models/contributor-revision.model";
import {UnitCode, UnitCodeResult} from "@app/shared/models/unit-code.model";
import {SectionCode, SectionCodeResult} from "@app/shared/models/section-code.model";
import {PositionCode, PositionCodeResult} from "@app/shared/models/position-code.model";
import {ContributorBeneficiary} from "@app/shared/models/contributor-beneficiary.model";
import {ContributorAccount, ContributorAccountResult} from "@app/shared/models/contributor-account.model";
import {
    ContributionRevision,
    ContributionRevisionRecordSummary,
    ContributionRevisionRecordSummaryResult,
    ContributionRevisionResult,
    ContributionRevisionTaskSummary,
    ContributionRevisionTaskSummaryResult
} from "@app/shared/models/contribution-revision.model";
import {ContributorRevisionItem} from "@app/shared/models/contributor-revision-item.model";
import {ContributorJournalTaskStarter} from "@app/shared/models/contributor-journal-task-starter.model";
import {ContributorJournalTransaction} from "@app/shared/models/contributor-journal-transaction.model";
import {ContributorRevisionTaskStarter} from "@app/shared/models/contributor-revision-task-starter.model";
import {ContributionRevisionTaskStarter} from "@app/shared/models/contribution-revision-task-starter.model";
import {
    MonthlyClosing, MonthlyClosingRecordSummary,
    MonthlyClosingRecordSummaryResult, MonthlyClosingResult, MonthlyClosingTaskSummary,
    MonthlyClosingTaskSummaryResult
} from "@app/shared/models/monthly-closing.model";
import {MonthlyClosingTaskStarter} from "@app/shared/models/monthly-closing-task-starter.model";
import {
    YearlyClosing, YearlyClosingRecordSummary,
    YearlyClosingRecordSummaryResult, YearlyClosingResult, YearlyClosingTaskSummary,
    YearlyClosingTaskSummaryResult
} from "@app/shared/models/yearly-closing.model";
import {YearlyClosingTaskStarter} from "@app/shared/models/yearly-closing-task-starter.model";

@Injectable()
export class AccountingService {

    private ENDPOINT_API = `${environment.endpoint}/api/accounting`;

    constructor(public http: HttpClient) {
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

    startContributorJournalTask(drafter: ContributorJournalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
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
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entries`;
        return this.http.get<ContributorJournalEntry[]>(url);
    }

    addContributorJournalEntry(journal: ContributorJournal, entry: ContributorJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entries`;
        return this.http.post<ApplicationSuccess>(url, entry);
    }

    updateContributorJournalEntry(journal: ContributorJournal, entry: ContributorJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entries/${entry.id}`;
        return this.http.put<ApplicationSuccess>(url, entry);
    }

    deleteContributorJournalEntry(journal: ContributorJournal, entry: ContributorJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-entries/${entry.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    //  transaction
    findContributorJournalTransactions(journal: ContributorJournal): Observable<ContributorJournalTransaction[]> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-transactions`;
        return this.http.get<ContributorJournalTransaction[]>(url);
    }

    addContributorJournalTransaction(journal: ContributorJournal, transaction: ContributorJournalTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateContributorJournalTransaction(journal: ContributorJournal, transaction: ContributorJournalTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteContributorJournalTransaction(journal: ContributorJournal, transaction: ContributorJournalTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-journals/${journal.referenceNo}/contributor-journal-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business

    // =================================================================================================================
    // YEARLY CLOSING
    // =================================================================================================================

    findYearlyClosingByReferenceNo(referenceNo: string): Observable<YearlyClosing> {
        const url = `${this.ENDPOINT_API}/yearly-closings/${referenceNo}`;
        return this.http.get<YearlyClosing>(url);
    }

    findAssignedYearlyClosings(filter: string, page: number): Observable<YearlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/yearly-closings/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<YearlyClosingTaskSummaryResult>(url);
    }

    findPooledYearlyClosings(filter: string, page: number): Observable<YearlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/yearly-closings/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<YearlyClosingTaskSummaryResult>(url);
    }

    findRecordYearlyClosings(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<YearlyClosingRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/yearly-closings/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<YearlyClosingRecordSummaryResult>(url);
    }

    findYearlyClosingTaskByTaskId(taskId: string): Observable<YearlyClosingTaskSummary> {
        const url = `${this.ENDPOINT_API}/yearly-closings/view-task/${taskId}`;
        console.log(url);
        return this.http.get<YearlyClosingTaskSummary>(url);
    }

    findYearlyClosingRecordByRecordId(recordId: string): Observable<YearlyClosingRecordSummary> {
        return this.http.get<YearlyClosingRecordSummary>(
            this.ENDPOINT_API + '/yearly-closings/view-record/' + recordId
        );
    }

    findPagedYearlyClosings(filter: string, page: number): Observable<YearlyClosingResult> {
        const url = `${this.ENDPOINT_API}/yearly-closings/yearlyClosings?filter=${filter}&page=${page}`;
        return this.http.get<YearlyClosingResult>(url);
    }

    startYearlyClosingTask(drafter: YearlyClosingTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeYearlyClosingTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseYearlyClosingTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimYearlyClosingTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeYearlyClosingTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateYearlyClosing(closing: YearlyClosing): Observable<YearlyClosing> {
        const url = `${this.ENDPOINT_API}/yearly-closings/${closing.referenceNo}`;
        return this.http.put<YearlyClosing>(url, closing);
    }

    queryYearlyClosingTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedYearlyClosingTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/yearly-closings/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledYearlyClosingTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/yearly-closings/count-pooled-task`;
        return this.http.get<number>(url);
    }

    //  transaction
    // findYearlyClosingTransactions(closing: YearlyClosing): Observable<YearlyClosingTransaction[]> {
    //     const url = `${this.ENDPOINT_API}/yearly-closings/${closing.referenceNo}/yearly-closing-transactions`;
    //     return this.http.get<YearlyClosingTransaction[]>(url);
    // }
    //
    // addYearlyClosingTransaction(closing: YearlyClosing, transaction: YearlyClosingTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/yearly-closings/${closing.referenceNo}/yearly-closing-transactions`;
    //     return this.http.post<ApplicationSuccess>(url, transaction);
    // }
    //
    // updateYearlyClosingTransaction(closing: YearlyClosing, transaction: YearlyClosingTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/yearly-closings/${closing.referenceNo}/yearly-closing-transactions/${transaction.id}`;
    //     return this.http.put<ApplicationSuccess>(url, transaction);
    // }
    //
    // deleteYearlyClosingTransaction(closing: YearlyClosing, transaction: YearlyClosingTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/yearly-closings/${closing.referenceNo}/yearly-closing-transactions/${transaction.id}`;
    //     return this.http.delete<ApplicationSuccess>(url);
    // }

    // business


    // =================================================================================================================
    // MONTHLY CLOSING
    // =================================================================================================================

    findMonthlyClosingByReferenceNo(referenceNo: string): Observable<MonthlyClosing> {
        const url = `${this.ENDPOINT_API}/monthly-closings/${referenceNo}`;
        return this.http.get<MonthlyClosing>(url);
    }

    findAssignedMonthlyClosings(filter: string, page: number): Observable<MonthlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/monthly-closings/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<MonthlyClosingTaskSummaryResult>(url);
    }

    findPooledMonthlyClosings(filter: string, page: number): Observable<MonthlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/monthly-closings/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<MonthlyClosingTaskSummaryResult>(url);
    }

    findRecordMonthlyClosings(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<MonthlyClosingRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/monthly-closings/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<MonthlyClosingRecordSummaryResult>(url);
    }

    findMonthlyClosingTaskByTaskId(taskId: string): Observable<MonthlyClosingTaskSummary> {
        const url = `${this.ENDPOINT_API}/monthly-closings/view-task/${taskId}`;
        console.log(url);
        return this.http.get<MonthlyClosingTaskSummary>(url);
    }

    findMonthlyClosingRecordByRecordId(recordId: string): Observable<MonthlyClosingRecordSummary> {
        return this.http.get<MonthlyClosingRecordSummary>(
            this.ENDPOINT_API + '/monthly-closings/view-record/' + recordId
        );
    }

    findPagedMonthlyClosings(filter: string, page: number): Observable<MonthlyClosingResult> {
        const url = `${this.ENDPOINT_API}/monthly-closings/monthlyClosings?filter=${filter}&page=${page}`;
        return this.http.get<MonthlyClosingResult>(url);
    }

    startMonthlyClosingTask(drafter: MonthlyClosingTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeMonthlyClosingTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseMonthlyClosingTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimMonthlyClosingTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeMonthlyClosingTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateMonthlyClosing(closing: MonthlyClosing): Observable<MonthlyClosing> {
        const url = `${this.ENDPOINT_API}/monthly-closings/${closing.referenceNo}`;
        return this.http.put<MonthlyClosing>(url, closing);
    }

    queryMonthlyClosingTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedMonthlyClosingTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/monthly-closings/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledMonthlyClosingTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/monthly-closings/count-pooled-task`;
        return this.http.get<number>(url);
    }

    //  transaction
    // findMonthlyClosingTransactions(closing: MonthlyClosing): Observable<MonthlyClosingTransaction[]> {
    //     const url = `${this.ENDPOINT_API}/monthly-closings/${closing.referenceNo}/contributor-closing-transactions`;
    //     return this.http.get<MonthlyClosingTransaction[]>(url);
    // }
    //
    // addMonthlyClosingTransaction(closing: MonthlyClosing, transaction: MonthlyClosingTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/monthly-closings/${closing.referenceNo}/contributor-closing-transactions`;
    //     return this.http.post<ApplicationSuccess>(url, transaction);
    // }
    //
    // updateMonthlyClosingTransaction(closing: MonthlyClosing, transaction: MonthlyClosingTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/monthly-closings/${closing.referenceNo}/contributor-closing-transactions/${transaction.id}`;
    //     return this.http.put<ApplicationSuccess>(url, transaction);
    // }
    //
    // deleteMonthlyClosingTransaction(closing: MonthlyClosing, transaction: MonthlyClosingTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/monthly-closings/${closing.referenceNo}/contributor-closing-transactions/${transaction.id}`;
    //     return this.http.delete<ApplicationSuccess>(url);
    // }

    // business
}
