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
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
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

@Injectable()
export class RegistryService {

    private ENDPOINT_API = `${environment.endpoint}/api/registry`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // SECTION CODE
    // ============================================================================================

    findPagedSectionCodes(filter: string, page: number): Observable<SectionCodeResult> {
        const url = `${this.ENDPOINT_API}/section-codes?filter=${filter}&page=${page}`;
        return this.http.get<SectionCodeResult>(url);
    }

    findSectionCodeById(id: number): Observable<SectionCode> {
        const url = `${this.ENDPOINT_API}/section-codes/${id}`;
        return this.http.get<SectionCode>(url);
    }

    findSectionCodeByCode(code: string): Observable<SectionCode> {
        const url = `${this.ENDPOINT_API}/section-codes/${code}`;
        return this.http.get<SectionCode>(url);
    }

    findSectionCodes(filter: string): Observable<SectionCode[]> {
        const url = `${this.ENDPOINT_API}/section-codes?filter=${filter}`;
        return this.http.get<SectionCode[]>(url);
    }

    saveSectionCode(sectionCode: SectionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/section-codes`;
        return this.http.post<ApplicationSuccess>(url, sectionCode);
    }

    updateSectionCode(sectionCode: SectionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/section-codes/${sectionCode.id}`;
        return this.http.put<ApplicationSuccess>(url, sectionCode);
    }

    removeSectionCode(sectionCode: SectionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/section-codes/${sectionCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // ============================================================================================
    // UNIT CODE
    // ============================================================================================

    findPagedUnitCodes(filter: string, page: number): Observable<UnitCodeResult> {
        const url = `${this.ENDPOINT_API}/unit-codes?filter=${filter}&page=${page}`;
        return this.http.get<UnitCodeResult>(url);
    }

    findUnitCodeById(id: number): Observable<UnitCode> {
        const url = `${this.ENDPOINT_API}/unit-codes/${id}`;
        return this.http.get<UnitCode>(url);
    }

    findUnitCodeByCode(code: string): Observable<UnitCode> {
        const url = `${this.ENDPOINT_API}/unit-codes/${code}`;
        return this.http.get<UnitCode>(url);
    }

    findUnitCodes(filter: string): Observable<UnitCode[]> {
        const url = `${this.ENDPOINT_API}/unit-codes?filter=${filter}`;
        return this.http.get<UnitCode[]>(url);
    }

    saveUnitCode(unitCode: UnitCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/unit-codes`;
        return this.http.post<ApplicationSuccess>(url, unitCode);
    }

    updateUnitCode(unitCode: UnitCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/unit-codes/${unitCode.id}`;
        return this.http.put<ApplicationSuccess>(url, unitCode);
    }

    removeUnitCode(unitCode: UnitCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/unit-codes/${unitCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // ============================================================================================
    // POSITION CODE
    // ============================================================================================

    findPagedPositionCodes(filter: string, page: number): Observable<PositionCodeResult> {
        const url = `${this.ENDPOINT_API}/position-codes?filter=${filter}&page=${page}`;
        return this.http.get<PositionCodeResult>(url);
    }

    findPositionCodeById(id: number): Observable<PositionCode> {
        const url = `${this.ENDPOINT_API}/position-codes/${id}`;
        return this.http.get<PositionCode>(url);
    }

    findPositionCodeByCode(code: string): Observable<PositionCode> {
        const url = `${this.ENDPOINT_API}/position-codes/${code}`;
        return this.http.get<PositionCode>(url);
    }

    findPositionCodes(filter: string): Observable<PositionCode[]> {
        const url = `${this.ENDPOINT_API}/position-codes?filter=${filter}`;
        return this.http.get<PositionCode[]>(url);
    }

    savePositionCode(positionCode: PositionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/position-codes`;
        return this.http.post<ApplicationSuccess>(url, positionCode);
    }

    updatePositionCode(positionCode: PositionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/position-codes/${positionCode.id}`;
        return this.http.put<ApplicationSuccess>(url, positionCode);
    }

    removePositionCode(positionCode: PositionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/position-codes/${positionCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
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

    lookupContributionCodes(filter: string): Observable<ContributionCode[]> {
        const url = `${this.ENDPOINT_API}/contribution-codes/lookup?filter=${filter}`;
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

    lookupContributors(filter: string): Observable<Contributor[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/lookup?filter=${filter}`);
        return this.http.get<Contributor[]>(url);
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
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}`;
        return this.http.put<ApplicationSuccess>(url, contributor);
    }

    // beneficiaries

    findContributorBeneficiaries(contributor: Contributor): Observable<ContributorBeneficiary[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-beneficiaries`);
        return this.http.get<ContributorBeneficiary[]>(url);
    }

    addContributorBeneficiary(contributor: Contributor, beneficiary: ContributorBeneficiary): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-beneficiaries`;
        return this.http.post<ApplicationSuccess>(url, beneficiary);
    }

    updateContributorBeneficiary(contributor: Contributor,beneficiary: ContributorBeneficiary): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-beneficiaries`;
        return this.http.put<ApplicationSuccess>(url, beneficiary);
    }

    deleteContributorBeneficiary(contributor: Contributor,beneficiary: ContributorBeneficiary): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-beneficiaries`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // =================================================================================================================
    // CONTRIBUTOR ACCOUNT
    // =================================================================================================================

    findContributorAccounts(contributor: Contributor): Observable<ContributorAccount[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-accounts`);
        return this.http.get<ContributorAccount[]>(url);
    }

    saveContributorAccount(contributor: Contributor, account: ContributorAccount): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-accounts`;
        return this.http.post<ApplicationSuccess>(url, account);
    }

    updateContributorAccount(contributor: Contributor,account: ContributorAccount): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-accounts`;
        return this.http.put<ApplicationSuccess>(url, account);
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
    // CONTRIBUTOR REVISION
    // =================================================================================================================

    findContributorRevisionByReferenceNo(referenceNo: string): Observable<ContributorRevision> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${referenceNo}`;
        return this.http.get<ContributorRevision>(url);
    }

    findAssignedContributorRevisions(filter: string, page: number): Observable<ContributorRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ContributorRevisionTaskSummaryResult>(url);
    }

    findPooledContributorRevisions(filter: string, page: number): Observable<ContributorRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ContributorRevisionTaskSummaryResult>(url);
    }

    findRecordContributorRevisions(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<ContributorRevisionRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contributor-revisions/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributorRevisionRecordSummaryResult>(url);
    }

    findContributorRevisionTaskByTaskId(taskId: string): Observable<ContributorRevisionTaskSummary> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ContributorRevisionTaskSummary>(url);
    }

    findContributorRevisionRecordByRecordId(recordId: string): Observable<ContributorRevisionRecordSummary> {
        return this.http.get<ContributorRevisionRecordSummary>(
            this.ENDPOINT_API + '/contributor-revisions/view-record/' + recordId
        );
    }

    findPagedContributorRevisions(filter: string, page: number): Observable<ContributorRevisionResult> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/contributorRevisions?filter=${filter}&page=${page}`;
        return this.http.get<ContributorRevisionResult>(url);
    }

    startContributorRevisionTask(revision: ContributorRevisionTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/start-task`;
        return this.http.post<ApplicationSuccess>(url, revision);
    }

    completeContributorRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributorRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributorRevisionTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeContributorRevisionTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributorRevision(revision: ContributorRevision): Observable<ContributorRevision> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.referenceNo}`;
        return this.http.put<ContributorRevision>(url, revision);
    }

    queryContributorRevisionTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedContributorRevisionTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledContributorRevisionTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/count-pooled-task`;
        return this.http.get<number>(url);
    }

    //  item
    findContributorRevisionItems(revision: ContributorRevision): Observable<ContributorRevisionItem[]> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.referenceNo}/contributor-revision-items`;
        return this.http.get<ContributorRevisionItem[]>(url);
    }

    addContributorRevisionItem(revision: ContributorRevision, item: ContributorRevisionItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.referenceNo}/contributor-revision-items`;
        return this.http.post<ApplicationSuccess>(url, item);
    }

    updateContributorRevisionItem(revision: ContributorRevision, item: ContributorRevisionItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.referenceNo}/contributor-revision-items/${item.id}`;
        return this.http.put<ApplicationSuccess>(url, item);
    }

    deleteContributorRevisionItem(revision: ContributorRevision, item: ContributorRevisionItem): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.referenceNo}/contributor-revision-items/${item.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business

    // =================================================================================================================
    // CONTRIBUTION REVISION
    // =================================================================================================================

    findContributionRevisionByReferenceNo(referenceNo: string): Observable<ContributionRevision> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/${referenceNo}`;
        return this.http.get<ContributionRevision>(url);
    }

    findAssignedContributionRevisions(filter: string, page: number): Observable<ContributionRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ContributionRevisionTaskSummaryResult>(url);
    }

    findPooledContributionRevisions(filter: string, page: number): Observable<ContributionRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ContributionRevisionTaskSummaryResult>(url);
    }

    findRecordContributionRevisions(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<ContributionRevisionRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contribution-revisions/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributionRevisionRecordSummaryResult>(url);
    }

    findContributionRevisionTaskByTaskId(taskId: string): Observable<ContributionRevisionTaskSummary> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ContributionRevisionTaskSummary>(url);
    }

    findContributionRevisionRecordByRecordId(recordId: string): Observable<ContributionRevisionRecordSummary> {
        return this.http.get<ContributionRevisionRecordSummary>(
            this.ENDPOINT_API + '/contribution-revisions/view-record/' + recordId
        );
    }

    findPagedContributionRevisions(filter: string, page: number): Observable<ContributionRevisionResult> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/contributionRevisions?filter=${filter}&page=${page}`;
        return this.http.get<ContributionRevisionResult>(url);
    }

    startContributionRevisionTask(starter: ContributionRevisionTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeContributionRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributionRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributionRevisionTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeContributionRevisionTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributionRevision(revision: ContributionRevision): Observable<ContributionRevision> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/${revision.referenceNo}`;
        return this.http.put<ContributionRevision>(url, revision);
    }

    queryContributionRevisionTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedContributionRevisionTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledContributionRevisionTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // business
}
