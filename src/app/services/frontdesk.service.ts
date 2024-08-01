import {Injectable} from "@angular/core";
import {environment} from "@app/environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {
    ProgramWithdrawal,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from "@app/shared/models/program-withdrawal.model";
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {Contributor, ContributorResult} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {WithdrawalEligibilityResult} from "@app/shared/models/withdrawal-eligibility-result.model";
import {ProgramWithdrawalEligibilityChecker} from "@app/shared/models/program-withdrawal-eligibility-checker.model";
import {WithdrawalTracker} from "@app/shared/models/withdrawal-tracker.model";
import {ContributionRevisionTracker} from "@app/shared/models/contribution-revision-tracker.model";
import {ContributorService} from "@app/shared/models/contributor-service.model";

@Injectable()
export class FrontdeskService {

    private ENDPOINT_API = `${environment.endpoint}/api/frontdesk`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // CONTRIBUTOR
    // ============================================================================================

    findPagedContributors(filter: string, limit: number, page: number): Observable<ContributorResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors?filter=${filter}&limit=${limit}&page=${page}`);
        return this.http.get<ContributorResult>(url);
    }

    findContributorByUuid(uuid: string): Observable<Contributor> {
        const url = `${this.ENDPOINT_API}/contributors/${uuid}`;
        return this.http.get<Contributor>(url);
    }

    findContributorServices(contributor: Contributor): Observable<ContributorService[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-services`);
        return this.http.get<ContributorService[]>(url);
    }

    findContributorServiceByUuid(uuid: string): Observable<ContributorService> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services/${uuid}`);
        return this.http.get<ContributorService>(url);
    }

    findContributorAccounts(contributor: Contributor): Observable<ContributorAccount[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributors`);
        return this.http.get<ContributorAccount[]>(url);
    }

    findContributorAccountByUuid(uuid: string): Observable<ContributorAccount> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${uuid}`);
        return this.http.get<ContributorAccount>(url);
    }

    // =================================================================================================================
    //  CONTRIBUTION REVISION TRACKER
    // =================================================================================================================

    lookupContributionRevisionTrackerByRevisionNo(contributionRevisionNo: string): Observable<ContributionRevisionTracker> {
        const url = `${this.ENDPOINT_API}/contribution-revision-trackers/lookup-by-revision-no?revisionNo=${contributionRevisionNo}`;
        return this.http.get<ContributionRevisionTracker>(url);
    }

    lookupContributionRevisionTrackersByMilitaryNo(militaryNo: string): Observable<ContributionRevisionTracker[]> {
        const url = `${this.ENDPOINT_API}/contribution-revision-trackers/lookup-by-military-no?militaryNo=${militaryNo}`;
        return this.http.get<ContributionRevisionTracker[]>(url);
    }

    lookupContributionRevisionTrackersByNricNo(nricNo: string): Observable<ContributionRevisionTracker[]> {
        const url = `${this.ENDPOINT_API}/contribution-revision-trackers/lookup-by-nric-no?nricNo=${nricNo}`;
        return this.http.get<ContributionRevisionTracker[]>(url);
    }


    // =================================================================================================================
    //  WITHDRAWAL TRACKER
    // =================================================================================================================

    lookupWithdrawalTrackerByWithdrawalNo(withdrawalNo: string): Observable<WithdrawalTracker> {
        const url = `${this.ENDPOINT_API}/withdrawal-trackers/lookup-by-withdrawal-no?withdrawalNo=${withdrawalNo}`;
        return this.http.get<WithdrawalTracker>(url);
    }

    lookupWithdrawalTrackersByMilitaryNo(militaryNo: string): Observable<WithdrawalTracker[]> {
        const url = `${this.ENDPOINT_API}/withdrawal-trackers/lookup-by-military-no?militaryNo=${militaryNo}`;
        return this.http.get<WithdrawalTracker[]>(url);
    }

    lookupWithdrawalTrackersByNricNo(nricNo: string): Observable<WithdrawalTracker[]> {
        const url = `${this.ENDPOINT_API}/withdrawal-trackers/lookup-by-nric-no?nricNo=${nricNo}`;
        return this.http.get<WithdrawalTracker[]>(url);
    }

    // =================================================================================================================
    //  WITHDRAWAL
    // =================================================================================================================

    findWithdrawalDocuments(withdrawal: Withdrawal): Observable<WithdrawalDocument[]> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.uuid}/withdrawal-documents`;
        return this.http.get<WithdrawalDocument[]>(url);
    }

    findWithdrawalDocumentChecklists(withdrawal: Withdrawal): Observable<WithdrawalDocumentChecklist[]> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.uuid}/withdrawal-document-checklists`;
        return this.http.get<WithdrawalDocumentChecklist[]>(url);
    }

    // business
    pickupWithdrawalDocuments(withdrawal: Withdrawal): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.uuid}/withdrawal-documents/pickup`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    // =================================================================================================================
    // PROGRAM WITHDRAWAL
    // =================================================================================================================

    findProgramWithdrawalByReferenceNo(referenceNo: string): Observable<ProgramWithdrawal> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/${referenceNo}`;
        return this.http.get<ProgramWithdrawal>(url);
    }

    findAssignedProgramWithdrawals(filter: string, limit: number, page: number): Observable<ProgramWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ProgramWithdrawalTaskSummaryResult>(url);
    }

    findPooledProgramWithdrawals(filter: string, limit: number, page: number): Observable<ProgramWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ProgramWithdrawalTaskSummaryResult>(url);
    }

    findProgramWithdrawalTaskByTaskId(taskId: string): Observable<ProgramWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ProgramWithdrawalTaskSummary>(url);
    }

    checkProgramWithdrawalEligibility(checker: ProgramWithdrawalEligibilityChecker): Observable<WithdrawalEligibilityResult> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/check-eligibility`;
        console.log(url);
        return this.http.post<WithdrawalEligibilityResult>(url, checker);
    }

    startProgramWithdrawalTask(starter: ProgramWithdrawalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeProgramWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseProgramWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/program-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimProgramWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/program-withdrawals/claim-task/${taskId}`;
        return this.http.post(url, null);
    }

    removeProgramWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/program-withdrawals/remove-task/${taskId}`;
        return this.http.post(url, remover);
    }

    updateProgramWithdrawal(withdrawal: ProgramWithdrawal): Observable<ProgramWithdrawal> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<ProgramWithdrawal>(url, withdrawal);
    }

    queryProgramWithdrawalTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/program-withdrawals/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedProgramWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledProgramWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/count-pooled-task`;
        return this.http.get<number>(url);
    }

}
