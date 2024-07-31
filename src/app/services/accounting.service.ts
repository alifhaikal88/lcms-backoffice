import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {environment} from "@app/environments/environment";
import {
    ContributorAccountJournal,
    ContributorAccountJournalRecordSummary,
    ContributorAccountJournalRecordSummaryResult,
    ContributorAccountJournalResult,
    ContributorAccountJournalTaskSummary,
    ContributorAccountJournalTaskSummaryResult
} from "@app/shared/models/contributor-account-journal.model";
import {ContributorAccountJournalEntry} from "@app/shared/models/contributor-account-journal-entry.model";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {ContributorAccountJournalTaskStarter} from "@app/shared/models/contributor-account-journal-task-starter.model";
import {ContributorAccountJournalTransaction} from "@app/shared/models/contributor-account-journal-transaction.model";
import {
    MonthlyClosing,
    MonthlyClosingRecordSummary,
    MonthlyClosingRecordSummaryResult,
    MonthlyClosingResult,
    MonthlyClosingTaskSummary,
    MonthlyClosingTaskSummaryResult
} from "@app/shared/models/monthly-closing.model";
import {MonthlyClosingTaskStarter} from "@app/shared/models/monthly-closing-task-starter.model";
import {
    YearlyClosing,
    YearlyClosingRecordSummary,
    YearlyClosingRecordSummaryResult,
    YearlyClosingResult,
    YearlyClosingTaskSummary,
    YearlyClosingTaskSummaryResult
} from "@app/shared/models/yearly-closing.model";
import {YearlyClosingTaskStarter} from "@app/shared/models/yearly-closing-task-starter.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {ContributorAccountJournalDocument} from "@app/shared/models/contributor-account-journal-document.model";
import {
    GazetteDeclaration,
    GazetteDeclarationRecordSummary,
    GazetteDeclarationRecordSummaryResult,
    GazetteDeclarationResult,
    GazetteDeclarationTaskSummary,
    GazetteDeclarationTaskSummaryResult
} from "@app/shared/models/gazette-declaration.model";
import {GazetteDeclarationTaskStarter} from "@app/shared/models/gazette-declaration-task-starter.model";
import {GazetteDeclarationAccount} from "@app/shared/models/gazette-declaration-account.model";
import {GazetteDeclarationVoucher} from "@app/shared/models/gazette-declaration-voucher.model";
import {GazetteDeclarationTransaction} from "@app/shared/models/gazette-declaration-transaction.model";
import {GazetteDeclarationDocument} from "@app/shared/models/gazette-declaration-document.model";
import {
    ContributorAccountRollover,
    ContributorAccountRolloverRecordSummary,
    ContributorAccountRolloverRecordSummaryResult,
    ContributorAccountRolloverResult,
    ContributorAccountRolloverTaskSummary,
    ContributorAccountRolloverTaskSummaryResult
} from "@app/shared/models/contributor-account-rollover.model";
import {
    ContributorAccountRolloverTaskStarter
} from "@app/shared/models/contributor-account-rollover-task-starter.model";
import {ContributorAccountRolloverTransaction} from "@app/shared/models/contributor-account-rollover-transaction.model";
import {ContributorAccountRolloverDocument} from "@app/shared/models/contributor-account-rollover-document.model";

@Injectable()
export class AccountingService {

    private ENDPOINT_API = `${environment.endpoint}/api/accounting`;

    constructor(public http: HttpClient) {
    }

    // =================================================================================================================
    // CONTRIBUTOR JOURNAL
    // =================================================================================================================

    findContributorAccountRolloverByReferenceNo(referenceNo: string): Observable<ContributorAccountRollover> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${referenceNo}`;
        return this.http.get<ContributorAccountRollover>(url);
    }

    findAssignedContributorAccountRollovers(filter: string, limit: number, page: number): Observable<ContributorAccountRolloverTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorAccountRolloverTaskSummaryResult>(url);
    }

    findPooledContributorAccountRollovers(filter: string, limit: number, page: number): Observable<ContributorAccountRolloverTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorAccountRolloverTaskSummaryResult>(url);
    }

    findArchivedRecordContributorAccountRollovers(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<ContributorAccountRolloverRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contributor-account-rollovers/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributorAccountRolloverRecordSummaryResult>(url);
    }

    findContributorAccountRolloverTaskByTaskId(taskId: string): Observable<ContributorAccountRolloverTaskSummary> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/view-task/${taskId}`;
        return this.http.get<ContributorAccountRolloverTaskSummary>(url);
    }

    findContributorAccountRolloverRecordByRecordId(recordId: string): Observable<ContributorAccountRolloverRecordSummary> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/view-record/${recordId}`;
        return this.http.get<ContributorAccountRolloverRecordSummary>(url);
    }

    findPagedContributorAccountRollovers(filter: string, limit: number, page: number): Observable<ContributorAccountRolloverResult> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorAccountRolloverResult>(url);
    }

    startContributorAccountRolloverTask(drafter: ContributorAccountRolloverTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeContributorAccountRolloverTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributorAccountRolloverTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributorAccountRolloverTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeContributorAccountRolloverTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributorAccountRollover(journal: ContributorAccountRollover): Observable<ContributorAccountRollover> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}`;
        return this.http.put<ContributorAccountRollover>(url, journal);
    }

    queryContributorAccountRolloverTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countContributorAccountRolloverTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/task-count`;
        return this.http.get<TaskCount>(url);
    }

    //  transaction
    findContributorAccountRolloverTransactions(journal: ContributorAccountRollover): Observable<ContributorAccountRolloverTransaction[]> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-transactions`;
        return this.http.get<ContributorAccountRolloverTransaction[]>(url);
    }

    addContributorAccountRolloverTransaction(journal: ContributorAccountRollover, transaction: ContributorAccountRolloverTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateContributorAccountRolloverTransaction(journal: ContributorAccountRollover, transaction: ContributorAccountRolloverTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteContributorAccountRolloverTransaction(journal: ContributorAccountRollover, transaction: ContributorAccountRolloverTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    //  document
    findContributorAccountRolloverDocuments(journal: ContributorAccountRollover): Observable<ContributorAccountRolloverDocument[]> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-documents`;
        return this.http.get<ContributorAccountRolloverDocument[]>(url);
    }

    addContributorAccountRolloverDocument(journal: ContributorAccountRollover, document: ContributorAccountRolloverDocument): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-documents`;
        return this.http.post<ApplicationSuccess>(url, document);
    }

    updateContributorAccountRolloverDocument(journal: ContributorAccountRollover, document: ContributorAccountRolloverDocument): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-documents/${document.id}`;
        return this.http.put<ApplicationSuccess>(url, document);
    }

    deleteContributorAccountRolloverDocument(journal: ContributorAccountRollover, document: ContributorAccountRolloverDocument): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-rollovers/${journal.referenceNo}/contributor-account-rollover-documents/${document.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business


    // =================================================================================================================
    // CONTRIBUTOR JOURNAL
    // =================================================================================================================

    findContributorAccountJournalByReferenceNo(referenceNo: string): Observable<ContributorAccountJournal> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${referenceNo}`;
        return this.http.get<ContributorAccountJournal>(url);
    }

    findAssignedContributorAccountJournals(filter: string, limit: number, page: number): Observable<ContributorAccountJournalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorAccountJournalTaskSummaryResult>(url);
    }

    findPooledContributorAccountJournals(filter: string, limit: number, page: number): Observable<ContributorAccountJournalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorAccountJournalTaskSummaryResult>(url);
    }

    findArchivedRecordContributorAccountJournals(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<ContributorAccountJournalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contributor-account-journals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributorAccountJournalRecordSummaryResult>(url);
    }

    findContributorAccountJournalTaskByTaskId(taskId: string): Observable<ContributorAccountJournalTaskSummary> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/view-task/${taskId}`;
        return this.http.get<ContributorAccountJournalTaskSummary>(url);
    }

    findContributorAccountJournalRecordByRecordId(recordId: string): Observable<ContributorAccountJournalRecordSummary> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/view-record/${recordId}`;
        return this.http.get<ContributorAccountJournalRecordSummary>(url);
    }

    findPagedContributorAccountJournals(filter: string, limit: number, page: number): Observable<ContributorAccountJournalResult> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorAccountJournalResult>(url);
    }

    startContributorAccountJournalTask(drafter: ContributorAccountJournalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeContributorAccountJournalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributorAccountJournalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributorAccountJournalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeContributorAccountJournalTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributorAccountJournal(journal: ContributorAccountJournal): Observable<ContributorAccountJournal> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}`;
        return this.http.put<ContributorAccountJournal>(url, journal);
    }

    queryContributorAccountJournalTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countContributorAccountJournalTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/task-count`;
        return this.http.get<TaskCount>(url);
    }

    //  entry
    findContributorAccountJournalEntries(journal: ContributorAccountJournal): Observable<ContributorAccountJournalEntry[]> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-entries`;
        return this.http.get<ContributorAccountJournalEntry[]>(url);
    }

    addContributorAccountJournalEntry(journal: ContributorAccountJournal, entry: ContributorAccountJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-entries`;
        return this.http.post<ApplicationSuccess>(url, entry);
    }

    updateContributorAccountJournalEntry(journal: ContributorAccountJournal, entry: ContributorAccountJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-entries/${entry.id}`;
        return this.http.put<ApplicationSuccess>(url, entry);
    }

    deleteContributorAccountJournalEntry(journal: ContributorAccountJournal, entry: ContributorAccountJournalEntry): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-entries/${entry.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    //  transaction
    findContributorAccountJournalTransactions(journal: ContributorAccountJournal): Observable<ContributorAccountJournalTransaction[]> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-transactions`;
        return this.http.get<ContributorAccountJournalTransaction[]>(url);
    }

    addContributorAccountJournalTransaction(journal: ContributorAccountJournal, transaction: ContributorAccountJournalTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateContributorAccountJournalTransaction(journal: ContributorAccountJournal, transaction: ContributorAccountJournalTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteContributorAccountJournalTransaction(journal: ContributorAccountJournal, transaction: ContributorAccountJournalTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    //  document
    findContributorAccountJournalDocuments(journal: ContributorAccountJournal): Observable<ContributorAccountJournalDocument[]> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-documents`;
        return this.http.get<ContributorAccountJournalDocument[]>(url);
    }

    addContributorAccountJournalDocument(journal: ContributorAccountJournal, document: ContributorAccountJournalDocument): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-documents`;
        return this.http.post<ApplicationSuccess>(url, document);
    }

    updateContributorAccountJournalDocument(journal: ContributorAccountJournal, document: ContributorAccountJournalDocument): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-documents/${document.id}`;
        return this.http.put<ApplicationSuccess>(url, document);
    }

    deleteContributorAccountJournalDocument(journal: ContributorAccountJournal, document: ContributorAccountJournalDocument): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-account-journals/${journal.referenceNo}/contributor-account-journal-documents/${document.id}`;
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

    findAssignedYearlyClosings(filter: string, limit: number, page: number): Observable<YearlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/yearly-closings/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<YearlyClosingTaskSummaryResult>(url);
    }

    findPooledYearlyClosings(filter: string, limit: number, page: number): Observable<YearlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/yearly-closings/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<YearlyClosingTaskSummaryResult>(url);
    }

    findArchivedYearlyClosings(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<YearlyClosingRecordSummaryResult> {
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

    findPagedYearlyClosings(filter: string, limit: number, page: number): Observable<YearlyClosingResult> {
        const url = `${this.ENDPOINT_API}/yearly-closings/yearlyClosings?filter=${filter}&limit=${limit}&page=${page}`;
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

    claimYearlyClosingTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/yearly-closings/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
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

    countYearlyClosingTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/yearly-closings/task-count`;
        return this.http.get<TaskCount>(url);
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

    findAssignedMonthlyClosings(filter: string, limit: number, page: number): Observable<MonthlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/monthly-closings/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<MonthlyClosingTaskSummaryResult>(url);
    }

    findPooledMonthlyClosings(filter: string, limit: number, page: number): Observable<MonthlyClosingTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/monthly-closings/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<MonthlyClosingTaskSummaryResult>(url);
    }

    findArchivedMonthlyClosings(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<MonthlyClosingRecordSummaryResult> {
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

    findPagedMonthlyClosings(filter: string, limit: number, page: number): Observable<MonthlyClosingResult> {
        const url = `${this.ENDPOINT_API}/monthly-closings/monthlyClosings?filter=${filter}&limit=${limit}&page=${page}`;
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

    claimMonthlyClosingTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/monthly-closings/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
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


    countMonthlyClosinglTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/monthly-closings/task-count`;
        return this.http.get<TaskCount>(url);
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


    // =================================================================================================================
    // PARTNER PAYMENT
    // =================================================================================================================

    findGazetteDeclarationByReferenceNo(referenceNo: string): Observable<GazetteDeclaration> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${referenceNo}`;
        return this.http.get<GazetteDeclaration>(url);
    }

    findAssignedGazetteDeclarations(filter: string, limit: number, page: number): Observable<GazetteDeclarationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<GazetteDeclarationTaskSummaryResult>(url);
    }

    findPooledGazetteDeclarations(filter: string, limit: number, page: number): Observable<GazetteDeclarationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<GazetteDeclarationTaskSummaryResult>(url);
    }

    findArchivedGazetteDeclarations(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<GazetteDeclarationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/gazette-declarations/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<GazetteDeclarationRecordSummaryResult>(url);
    }

    findGazetteDeclarationTaskByTaskId(taskId: string): Observable<GazetteDeclarationTaskSummary> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/view-task/${taskId}`;
        console.log(url);
        return this.http.get<GazetteDeclarationTaskSummary>(url);
    }

    findGazetteDeclarationRecordByRecordId(recordId: string): Observable<GazetteDeclarationRecordSummary> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/view-record/${recordId}`;
        return this.http.get<GazetteDeclarationRecordSummary>(url);
    }

    findPagedGazetteDeclarations(filter: string, limit: number, page: number): Observable<GazetteDeclarationResult> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/gazette-declarations?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<GazetteDeclarationResult>(url);
    }

    startGazetteDeclarationTask(starter: GazetteDeclarationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeGazetteDeclarationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseGazetteDeclarationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimGazetteDeclarationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeGazetteDeclarationTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateGazetteDeclaration(payment: GazetteDeclaration): Observable<GazetteDeclaration> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${payment.uuid}`;
        return this.http.put<GazetteDeclaration>(url, payment);
    }

    queryGazetteDeclarationTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countGazetteDeclarationTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/task-count`;
        return this.http.get<TaskCount>(url);
    }

    //  account
    findGazetteDeclarationAccounts(payment: GazetteDeclaration): Observable<GazetteDeclarationAccount[]> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${payment.uuid}/gazette-declaration-accounts`;
        return this.http.get<GazetteDeclarationAccount[]>(url);
    }

    //  voucher
    findGazetteDeclarationVouchers(payment: GazetteDeclaration): Observable<GazetteDeclarationVoucher[]> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${payment.uuid}/gazette-declaration-vouchers`;
        return this.http.get<GazetteDeclarationVoucher[]>(url);
    }

    //  transaction
    findGazetteDeclarationTransactions(closing: GazetteDeclaration): Observable<GazetteDeclarationTransaction[]> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${closing.referenceNo}/gazette-declaration-transactions`;
        return this.http.get<GazetteDeclarationTransaction[]>(url);
    }

    addGazetteDeclarationTransaction(closing: GazetteDeclaration, transaction: GazetteDeclarationTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${closing.referenceNo}/gazette-declaration-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateGazetteDeclarationTransaction(closing: GazetteDeclaration, transaction: GazetteDeclarationTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${closing.referenceNo}/gazette-declaration-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteGazetteDeclarationTransaction(closing: GazetteDeclaration, transaction: GazetteDeclarationTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${closing.referenceNo}/gazette-declaration-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    //  document
    findGazetteDeclarationDocuments(closing: GazetteDeclaration): Observable<GazetteDeclarationDocument[]> {
        const url = `${this.ENDPOINT_API}/gazette-declarations/${closing.referenceNo}/gazette-declaration-documents`;
        return this.http.get<GazetteDeclarationDocument[]>(url);
    }


}
