import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {
    HajjWithdrawal,
    HajjWithdrawalRecordSummary,
    HajjWithdrawalRecordSummaryResult,
    HajjWithdrawalResult,
    HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult
} from "@app/shared/models/hajj-withdrawal.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    ProgramWithdrawal,
    ProgramWithdrawalRecordSummary,
    ProgramWithdrawalRecordSummaryResult,
    ProgramWithdrawalResult,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from "@app/shared/models/program-withdrawal.model";
import {Program, ProgramResult} from "@app/shared/models/program.model";
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {WithdrawalChecklist, WithdrawalChecklistResult} from "@app/shared/models/withdrawal-checklist.model";
import {
    EducationWithdrawal,
    EducationWithdrawalRecordSummary,
    EducationWithdrawalRecordSummaryResult,
    EducationWithdrawalResult,
    EducationWithdrawalTaskSummary,
    EducationWithdrawalTaskSummaryResult
} from "@app/shared/models/education-withdrawal.model";
import {HajjWithdrawalTaskStarter} from "@app/shared/models/hajj-withdrawal-task-starter.model";
import {EducationWithdrawalTaskStarter} from "@app/shared/models/education-withdrawal-task-starter.model";
import {
    HousingWithdrawal,
    HousingWithdrawalRecordSummary,
    HousingWithdrawalRecordSummaryResult,
    HousingWithdrawalResult,
    HousingWithdrawalTaskSummary,
    HousingWithdrawalTaskSummaryResult
} from "@app/shared/models/housing-withdrawal.model";
import {HousingWithdrawalTaskStarter} from "@app/shared/models/housing-withdrawal-task-starter.model";
import {UniversityCode, UniversityCodeResult} from "@app/shared/models/university-code.model";
import {EligibilityCode, EligibilityCodeResult} from "@app/shared/models/eligibility-code.model";
import {
    WithdrawalConfiguration,
    WithdrawalConfigurationResult
} from "@app/shared/models/withdrawal-configuration.model";
import {
    WithdrawalAmendment,
    WithdrawalAmendmentRecordSummary,
    WithdrawalAmendmentRecordSummaryResult,
    WithdrawalAmendmentResult,
    WithdrawalAmendmentTaskSummary,
    WithdrawalAmendmentTaskSummaryResult
} from "@app/shared/models/withdrawal-amendment.model";
import {WithdrawalAmendmentTaskStarter} from "@app/shared/models/withdrawal-amendment-task-starter.model";
import {
    WithdrawalCancellation,
    WithdrawalCancellationRecordSummary,
    WithdrawalCancellationRecordSummaryResult, WithdrawalCancellationResult,
    WithdrawalCancellationTaskSummary,
    WithdrawalCancellationTaskSummaryResult
} from "@app/shared/models/withdrawal-cancellation.model";
import {WithdrawalCancellationTaskStarter} from "@app/shared/models/withdrawal-cancellation-task-starter.model";
import {
    DormantWithdrawal, DormantWithdrawalRecordSummary,
    DormantWithdrawalRecordSummaryResult, DormantWithdrawalResult, DormantWithdrawalTaskSummary,
    DormantWithdrawalTaskSummaryResult
} from "@app/shared/models/dormant-withdrawal.model";
import {
    EosWithdrawal, EosWithdrawalRecordSummary,
    EosWithdrawalRecordSummaryResult, EosWithdrawalResult, EosWithdrawalTaskSummary,
    EosWithdrawalTaskSummaryResult
} from "@app/shared/models/eos-withdrawal.model";
import {EosWithdrawalTaskStarter} from "@app/shared/models/eos-withdrawal-task-starter.model";
import {DormantWithdrawalTaskStarter} from "@app/shared/models/dormant-withdrawal-task-starter.model";
import {EosCode, EosCodeResult} from "@app/shared/models/eos-code.model";
import {EscalationCode, EscalationCodeResult} from "@app/shared/models/escalation-code.model";
import {
    WithdrawalEscalationConfiguration,
    WithdrawalEscalationConfigurationResult
} from "@app/shared/models/withdrawal-escalation-configuration.model";

@Injectable()
export class WithdrawalService {

    private ENDPOINT_API = `${environment.endpoint}/api/withdrawal`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // ELIGIBILITY CODE
    // ============================================================================================

    findPagedEligibilityCodes(filter: string, page: number): Observable<EligibilityCodeResult> {
        const url = `${this.ENDPOINT_API}/eligibility-codes?filter=${filter}&page=${page}`;
        return this.http.get<EligibilityCodeResult>(url);
    }

    findEligibilityCodeById(id: number): Observable<EligibilityCode> {
        const url = `${this.ENDPOINT_API}/eligibility-codes/${id}`;
        return this.http.get<EligibilityCode>(url);
    }

    findEligibilityCodeByCode(code: string): Observable<EligibilityCode> {
        const url = `${this.ENDPOINT_API}/eligibility-codes/${code}`;
        return this.http.get<EligibilityCode>(url);
    }

    lookupEligibilityCodes(filter: string): Observable<EligibilityCode[]> {
        const url = `${this.ENDPOINT_API}/eligibility-codes/lookup?filter=${filter}`;
        return this.http.get<EligibilityCode[]>(url);
    }

    saveEligibilityCode(eligibilityCode: EligibilityCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eligibility-codes`;
        return this.http.post<ApplicationSuccess>(url, eligibilityCode);
    }

    updateEligibilityCode(eligibilityCode: EligibilityCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eligibility-codes/${eligibilityCode.id}`;
        return this.http.put<ApplicationSuccess>(url, eligibilityCode);
    }

    removeEligibilityCode(eligibilityCode: EligibilityCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eligibility-codes/${eligibilityCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // EOS CODE
    // ============================================================================================

    findPagedEosCodes(filter: string, page: number): Observable<EosCodeResult> {
        const url = `${this.ENDPOINT_API}/eos-codes?filter=${filter}&page=${page}`;
        return this.http.get<EosCodeResult>(url);
    }

    findEosCodeById(id: number): Observable<EosCode> {
        const url = `${this.ENDPOINT_API}/eos-codes/${id}`;
        return this.http.get<EosCode>(url);
    }

    findEosCodeByCode(code: string): Observable<EosCode> {
        const url = `${this.ENDPOINT_API}/eos-codes/${code}`;
        return this.http.get<EosCode>(url);
    }

    lookupEosCodes(filter: string): Observable<EosCode[]> {
        const url = `${this.ENDPOINT_API}/eos-codes/lookup?filter=${filter}`;
        return this.http.get<EosCode[]>(url);
    }

    saveEosCode(eosCode: EosCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eos-codes`;
        return this.http.post<ApplicationSuccess>(url, eosCode);
    }

    updateEosCode(eosCode: EosCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eos-codes/${eosCode.id}`;
        return this.http.put<ApplicationSuccess>(url, eosCode);
    }

    removeEosCode(eosCode: EosCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eos-codes/${eosCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // ESCALATION CODE
    // ============================================================================================

    findPagedEscalationCodes(filter: string, page: number): Observable<EscalationCodeResult> {
        const url = `${this.ENDPOINT_API}/escalation-codes?filter=${filter}&page=${page}`;
        return this.http.get<EscalationCodeResult>(url);
    }

    findEscalationCodeById(id: number): Observable<EscalationCode> {
        const url = `${this.ENDPOINT_API}/escalation-codes/${id}`;
        return this.http.get<EscalationCode>(url);
    }

    findEscalationCodeByCode(code: string): Observable<EscalationCode> {
        const url = `${this.ENDPOINT_API}/escalation-codes/${code}`;
        return this.http.get<EscalationCode>(url);
    }

    lookupEscalationCodes(filter: string): Observable<EscalationCode[]> {
        const url = `${this.ENDPOINT_API}/escalation-codes/lookup?filter=${filter}`;
        return this.http.get<EscalationCode[]>(url);
    }

    saveEscalationCode(escalationCode: EscalationCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/escalation-codes`;
        return this.http.post<ApplicationSuccess>(url, escalationCode);
    }

    updateEscalationCode(escalationCode: EscalationCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/escalation-codes/${escalationCode.id}`;
        return this.http.put<ApplicationSuccess>(url, escalationCode);
    }

    removeEscalationCode(escalationCode: EscalationCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/escalation-codes/${escalationCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // UNIVERSITY CODE
    // ============================================================================================

    findPagedUniversityCodes(filter: string, page: number): Observable<UniversityCodeResult> {
        const url = `${this.ENDPOINT_API}/university-codes?filter=${filter}&page=${page}`;
        return this.http.get<UniversityCodeResult>(url);
    }

    findUniversityCodeById(id: number): Observable<UniversityCode> {
        const url = `${this.ENDPOINT_API}/university-codes/${id}`;
        return this.http.get<UniversityCode>(url);
    }

    findUniversityCodeByCode(code: string): Observable<UniversityCode> {
        const url = `${this.ENDPOINT_API}/university-codes/${code}`;
        return this.http.get<UniversityCode>(url);
    }

    lookupUniversityCodes(filter: string): Observable<UniversityCode[]> {
        const url = `${this.ENDPOINT_API}/university-codes/lookup?filter=${filter}`;
        return this.http.get<UniversityCode[]>(url);
    }

    saveUniversityCode(universityCode: UniversityCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/university-codes`;
        return this.http.post<ApplicationSuccess>(url, universityCode);
    }

    updateUniversityCode(universityCode: UniversityCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/university-codes/${universityCode.id}`;
        return this.http.put<ApplicationSuccess>(url, universityCode);
    }

    removeUniversityCode(universityCode: UniversityCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/university-codes/${universityCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // WITHDRAWAL CONFIGURATION
    // ============================================================================================

    findPagedWithdrawalConfigurations(filter: string, page: number): Observable<WithdrawalConfigurationResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/withdrawal-configurations?filter=${filter}&page=${page}`);
        return this.http.get<WithdrawalConfigurationResult>(url);
    }

    findWithdrawalConfigurations(filter: string): Observable<WithdrawalConfiguration[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/withdrawal-configurations?filter=${filter}`);
        return this.http.get<WithdrawalConfiguration[]>(url);
    }

    findWithdrawalConfigurationByKey(key: string): Observable<WithdrawalConfiguration> {
        const url = `${this.ENDPOINT_API}/withdrawal-configurations/${key}`;
        return this.http.get<WithdrawalConfiguration>(url);
    }

    saveWithdrawalConfiguration(configuration: WithdrawalConfiguration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-configurations`;
        return this.http.post<ApplicationSuccess>(url, configuration);
    }

    updateWithdrawalConfiguration(configuration: WithdrawalConfiguration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-configurations/${configuration.key}`;
        return this.http.put<ApplicationSuccess>(url, configuration);
    }

    removeWithdrawalConfiguration(configuration: WithdrawalConfiguration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-configurations/${configuration.key}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // WITHDRAWAL ESCALATION CONFIGURATION
    // ============================================================================================

    findPagedWithdrawalEscalationConfigurations(filter: string, page: number): Observable<WithdrawalEscalationConfigurationResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/withdrawal-escalation-configurations?filter=${filter}&page=${page}`);
        return this.http.get<WithdrawalEscalationConfigurationResult>(url);
    }

    findWithdrawalEscalationConfigurations(filter: string): Observable<WithdrawalEscalationConfiguration[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/withdrawal-escalation-configurations?filter=${filter}`);
        return this.http.get<WithdrawalEscalationConfiguration[]>(url);
    }

    findWithdrawalEscalationConfigurationByKey(key: string): Observable<WithdrawalEscalationConfiguration> {
        const url = `${this.ENDPOINT_API}/withdrawal-escalation-configurations/${key}`;
        return this.http.get<WithdrawalEscalationConfiguration>(url);
    }

    saveWithdrawalEscalationConfiguration(configuration: WithdrawalEscalationConfiguration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-escalation-configurations`;
        return this.http.post<ApplicationSuccess>(url, configuration);
    }

    updateWithdrawalEscalationConfiguration(configuration: WithdrawalEscalationConfiguration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-escalation-configurations/${configuration.id}`;
        return this.http.put<ApplicationSuccess>(url, configuration);
    }

    removeWithdrawalEscalationConfiguration(configuration: WithdrawalEscalationConfiguration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-escalation-configurations/${configuration.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // PROGRAM
    // ============================================================================================

    findPagedPrograms(filter: string, page: number): Observable<ProgramResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/programs?filter=${filter}&page=${page}`);
        return this.http.get<ProgramResult>(url);
    }

    lookupPrograms(filter: string): Observable<Program[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/programs/lookup?filter=${filter}`);
        return this.http.get<Program[]>(url);
    }

    findProgramById(id: number): Observable<Program> {
        const url = `${this.ENDPOINT_API}/programs/${id}`;
        return this.http.get<Program>(url);
    }

    updateProgram(program: Program): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/programs/${program.id}`;
        return this.http.put<ApplicationSuccess>(url, program);
    }

    // ============================================================================================
    // WITHDRAWAL CHECKLIST
    // ============================================================================================

    findPagedWithdrawalChecklists(filter: string, page: number): Observable<WithdrawalChecklistResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/withdrawal-checklists?filter=${filter}&page=${page}`);
        return this.http.get<WithdrawalChecklistResult>(url);
    }

    lookupWithdrawalChecklists(filter: string): Observable<WithdrawalChecklist[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/withdrawal-checklists/lookup?filter=${filter}`);
        return this.http.get<WithdrawalChecklist[]>(url);
    }

    findWithdrawalChecklistById(id: number): Observable<WithdrawalChecklist> {
        const url = `${this.ENDPOINT_API}/withdrawal-checklists/${id}`;
        return this.http.get<WithdrawalChecklist>(url);
    }

    updateWithdrawalChecklist(program: WithdrawalChecklist): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-checklists/${program.id}`;
        return this.http.put<ApplicationSuccess>(url, program);
    }

    // =================================================================================================================
    //  WITHDRAWAL BUDGET
    // =================================================================================================================

    findWithdrawalBudgets(year: number): Observable<WithdrawalBudget[]> {
        const url = `${this.ENDPOINT_API}/withdrawal-budgets?year=${year}`;
        return this.http.get<WithdrawalBudget[]>(url);
    }

    findWithdrawalBudgetByUuid(uuid: string): Observable<WithdrawalBudget> {
        console.log(uuid);
        const url = `${this.ENDPOINT_API}/withdrawal-budgets/${uuid}`;
        return this.http.get<WithdrawalBudget>(url);
    }

    findTodayWithdrawalBudget(): Observable<WithdrawalBudget> {
        const url = `${this.ENDPOINT_API}/withdrawal-budgets/today`;
        return this.http.get<WithdrawalBudget>(url);
    }

    findWithdrawals(budget: WithdrawalBudget): Observable<Withdrawal[]> {
        const url = `${this.ENDPOINT_API}/withdrawal-budgets/${budget.uuid}/withdrawals`;
        return this.http.get<Withdrawal[]>(url);
    }

    // =================================================================================================================
    //  WITHDRAWAL
    // =================================================================================================================
    lookupWithdrawals(filter: string): Observable<Withdrawal[]> {
        const url = `${this.ENDPOINT_API}/withdrawals/lookup?filter=${filter}`;
        return this.http.get<Withdrawal[]>(url);
    }

    findWithdrawalByReferenceNo(referenceNo: string): Observable<ProgramWithdrawal> {
        const url = `${this.ENDPOINT_API}/withdrawals/${referenceNo}`;
        return this.http.get<ProgramWithdrawal>(url);
    }

    updateWithdrawal(withdrawal: Withdrawal): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<ApplicationSuccess>(url, withdrawal);
    }

    findWithdrawalDocuments(withdrawal: Withdrawal): Observable<WithdrawalDocument[]> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.uuid}/withdrawal-documents`;
        return this.http.get<WithdrawalDocument[]>(url);
    }

    findWithdrawalDocumentChecklists(withdrawal: Withdrawal): Observable<WithdrawalDocumentChecklist[]> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.uuid}/withdrawal-document-checklists`;
        return this.http.get<WithdrawalDocumentChecklist[]>(url);
    }

    findWithdrawalTransactions(withdrawal: Withdrawal): Observable<WithdrawalTransaction[]> {
        const url = `${this.ENDPOINT_API}/withdrawals/${withdrawal.uuid}/withdrawal-transactions`;
        return this.http.get<WithdrawalTransaction[]>(url);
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

    findAssignedProgramWithdrawals(filter: string, page: number): Observable<ProgramWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ProgramWithdrawalTaskSummaryResult>(url);
    }

    findPooledProgramWithdrawals(filter: string, page: number): Observable<ProgramWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<ProgramWithdrawalTaskSummaryResult>(url);
    }

    findRecordProgramWithdrawals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<ProgramWithdrawalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/program-withdrawals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ProgramWithdrawalRecordSummaryResult>(url);
    }

    findProgramWithdrawalTaskByTaskId(taskId: string): Observable<ProgramWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/program-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ProgramWithdrawalTaskSummary>(url);
    }

    findProgramWithdrawalRecordByRecordId(recordId: string): Observable<ProgramWithdrawalRecordSummary> {
        return this.http.get<ProgramWithdrawalRecordSummary>(
            this.ENDPOINT_API + '/program-withdrawals/view-record/' + recordId
        );
    }

    findPagedProgramWithdrawals(filter: string, page: number): Observable<ProgramWithdrawalResult> {
        const url = `${this.ENDPOINT_API}/program-withdrawals?filter=${filter}&page=${page}`;
        return this.http.get<ProgramWithdrawalResult>(url);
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

    startHajjWithdrawalTask(starter: HajjWithdrawalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeHajjWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseHajjWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimHajjWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/claim-task/${taskId}`;
        return this.http.post(url, null);
    }

    removeHajjWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/hajj-withdrawals/remove-task/${taskId}`;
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

    // =================================================================================================================
    // EDUCATION WITHDRAWAL
    // =================================================================================================================

    findEducationWithdrawalByReferenceNo(referenceNo: string): Observable<EducationWithdrawal> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/${referenceNo}`;
        return this.http.get<EducationWithdrawal>(url);
    }

    findAssignedEducationWithdrawals(filter: string, page: number): Observable<EducationWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<EducationWithdrawalTaskSummaryResult>(url);
    }

    findPooledEducationWithdrawals(filter: string, page: number): Observable<EducationWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<EducationWithdrawalTaskSummaryResult>(url);
    }

    findRecordEducationWithdrawals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<EducationWithdrawalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/education-withdrawals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<EducationWithdrawalRecordSummaryResult>(url);
    }

    findEducationWithdrawalTaskByTaskId(taskId: string): Observable<EducationWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<EducationWithdrawalTaskSummary>(url);
    }

    findEducationWithdrawalRecordByRecordId(recordId: string): Observable<EducationWithdrawalRecordSummary> {
        return this.http.get<EducationWithdrawalRecordSummary>(
            this.ENDPOINT_API + '/education-withdrawals/view-record/' + recordId
        );
    }

    findPagedEducationWithdrawals(filter: string, page: number): Observable<EducationWithdrawalResult> {
        const url = `${this.ENDPOINT_API}/education-withdrawals?filter=${filter}&page=${page}`;
        return this.http.get<EducationWithdrawalResult>(url);
    }

    startEducationWithdrawalTask(starter: EducationWithdrawalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeEducationWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseEducationWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/education-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimEducationWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/education-withdrawals/claim-task/${taskId}`;
        return this.http.post(url, null);
    }

    removeEducationWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/education-withdrawals/remove-task/${taskId}`;
        return this.http.post(url, remover);
    }

    updateEducationWithdrawal(withdrawal: EducationWithdrawal): Observable<EducationWithdrawal> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<EducationWithdrawal>(url, withdrawal);
    }

    queryEducationWithdrawalTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/education-withdrawals/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedEducationWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledEducationWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/education-withdrawals/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // =================================================================================================================
    // HOUSING WITHDRAWAL
    // =================================================================================================================

    findHousingWithdrawalByReferenceNo(referenceNo: string): Observable<HousingWithdrawal> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/${referenceNo}`;
        return this.http.get<HousingWithdrawal>(url);
    }

    findAssignedHousingWithdrawals(filter: string, page: number): Observable<HousingWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<HousingWithdrawalTaskSummaryResult>(url);
    }

    findPooledHousingWithdrawals(filter: string, page: number): Observable<HousingWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<HousingWithdrawalTaskSummaryResult>(url);
    }

    findRecordHousingWithdrawals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<HousingWithdrawalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/housing-withdrawals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<HousingWithdrawalRecordSummaryResult>(url);
    }

    findHousingWithdrawalTaskByTaskId(taskId: string): Observable<HousingWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<HousingWithdrawalTaskSummary>(url);
    }

    findHousingWithdrawalRecordByRecordId(recordId: string): Observable<HousingWithdrawalRecordSummary> {
        return this.http.get<HousingWithdrawalRecordSummary>(
            this.ENDPOINT_API + '/housing-withdrawals/view-record/' + recordId
        );
    }

    findPagedHousingWithdrawals(filter: string, page: number): Observable<HousingWithdrawalResult> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals?filter=${filter}&page=${page}`;
        return this.http.get<HousingWithdrawalResult>(url);
    }

    startHousingWithdrawalTask(starter: HousingWithdrawalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeHousingWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseHousingWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimHousingWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/claim-task/${taskId}`;
        return this.http.post(url, null);
    }

    removeHousingWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/remove-task/${taskId}`;
        return this.http.post(url, remover);
    }

    updateHousingWithdrawal(withdrawal: HousingWithdrawal): Observable<HousingWithdrawal> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<HousingWithdrawal>(url, withdrawal);
    }

    queryHousingWithdrawalTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedHousingWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledHousingWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/housing-withdrawals/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // =================================================================================================================
    // EOS WITHDRAWAL
    // =================================================================================================================

    findEosWithdrawalByReferenceNo(referenceNo: string): Observable<EosWithdrawal> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/${referenceNo}`;
        return this.http.get<EosWithdrawal>(url);
    }

    findAssignedEosWithdrawals(filter: string, page: number): Observable<EosWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<EosWithdrawalTaskSummaryResult>(url);
    }

    findPooledEosWithdrawals(filter: string, page: number): Observable<EosWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<EosWithdrawalTaskSummaryResult>(url);
    }

    findRecordEosWithdrawals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<EosWithdrawalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/eos-withdrawals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<EosWithdrawalRecordSummaryResult>(url);
    }

    findEosWithdrawalTaskByTaskId(taskId: string): Observable<EosWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<EosWithdrawalTaskSummary>(url);
    }

    findEosWithdrawalRecordByRecordId(recordId: string): Observable<EosWithdrawalRecordSummary> {
        return this.http.get<EosWithdrawalRecordSummary>(
            this.ENDPOINT_API + '/eos-withdrawals/view-record/' + recordId
        );
    }

    findPagedEosWithdrawals(filter: string, page: number): Observable<EosWithdrawalResult> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals?filter=${filter}&page=${page}`;
        return this.http.get<EosWithdrawalResult>(url);
    }

    startEosWithdrawalTask(starter: EosWithdrawalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeEosWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseEosWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimEosWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/claim-task/${taskId}`;
        return this.http.post(url, null);
    }

    removeEosWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/remove-task/${taskId}`;
        return this.http.post(url, remover);
    }

    updateEosWithdrawal(withdrawal: EosWithdrawal): Observable<EosWithdrawal> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<EosWithdrawal>(url, withdrawal);
    }

    queryEosWithdrawalTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedEosWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledEosWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/eos-withdrawals/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // =================================================================================================================
    // DORMANT WITHDRAWAL
    // =================================================================================================================

    findDormantWithdrawalByReferenceNo(referenceNo: string): Observable<DormantWithdrawal> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/${referenceNo}`;
        return this.http.get<DormantWithdrawal>(url);
    }

    findAssignedDormantWithdrawals(filter: string, page: number): Observable<DormantWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<DormantWithdrawalTaskSummaryResult>(url);
    }

    findPooledDormantWithdrawals(filter: string, page: number): Observable<DormantWithdrawalTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<DormantWithdrawalTaskSummaryResult>(url);
    }

    findRecordDormantWithdrawals(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<DormantWithdrawalRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/dormant-withdrawals/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<DormantWithdrawalRecordSummaryResult>(url);
    }

    findDormantWithdrawalTaskByTaskId(taskId: string): Observable<DormantWithdrawalTaskSummary> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/view-task/${taskId}`;
        console.log(url);
        return this.http.get<DormantWithdrawalTaskSummary>(url);
    }

    findDormantWithdrawalRecordByRecordId(recordId: string): Observable<DormantWithdrawalRecordSummary> {
        return this.http.get<DormantWithdrawalRecordSummary>(
            this.ENDPOINT_API + '/dormant-withdrawals/view-record/' + recordId
        );
    }

    findPagedDormantWithdrawals(filter: string, page: number): Observable<DormantWithdrawalResult> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals?filter=${filter}&page=${page}`;
        return this.http.get<DormantWithdrawalResult>(url);
    }

    startDormantWithdrawalTask(starter: DormantWithdrawalTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeDormantWithdrawalTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseDormantWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimDormantWithdrawalTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/claim-task/${taskId}`;
        return this.http.post(url, null);
    }

    removeDormantWithdrawalTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/remove-task/${taskId}`;
        return this.http.post(url, remover);
    }

    updateDormantWithdrawal(withdrawal: DormantWithdrawal): Observable<DormantWithdrawal> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/${withdrawal.referenceNo}`;
        return this.http.put<DormantWithdrawal>(url, withdrawal);
    }

    queryDormantWithdrawalTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedDormantWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledDormantWithdrawalTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/dormant-withdrawals/count-pooled-task`;
        return this.http.get<number>(url);
    }


    // =================================================================================================================
    // WITHDRAWAL AMENDMENT
    // =================================================================================================================

    findWithdrawalAmendmentByReferenceNo(referenceNo: string): Observable<WithdrawalAmendment> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/${referenceNo}`;
        return this.http.get<WithdrawalAmendment>(url);
    }

    findAssignedWithdrawalAmendments(filter: string, page: number): Observable<WithdrawalAmendmentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<WithdrawalAmendmentTaskSummaryResult>(url);
    }

    findPooledWithdrawalAmendments(filter: string, page: number): Observable<WithdrawalAmendmentTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<WithdrawalAmendmentTaskSummaryResult>(url);
    }

    findRecordWithdrawalAmendments(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<WithdrawalAmendmentRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/withdrawal-amendments/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<WithdrawalAmendmentRecordSummaryResult>(url);
    }

    findWithdrawalAmendmentTaskByTaskId(taskId: string): Observable<WithdrawalAmendmentTaskSummary> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/view-task/${taskId}`;
        console.log(url);
        return this.http.get<WithdrawalAmendmentTaskSummary>(url);
    }

    findWithdrawalAmendmentRecordByRecordId(recordId: string): Observable<WithdrawalAmendmentRecordSummary> {
        return this.http.get<WithdrawalAmendmentRecordSummary>(
            this.ENDPOINT_API + '/withdrawal-amendments/view-record/' + recordId
        );
    }

    findPagedWithdrawalAmendments(filter: string, page: number): Observable<WithdrawalAmendmentResult> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/withdrawalAmendments?filter=${filter}&page=${page}`;
        return this.http.get<WithdrawalAmendmentResult>(url);
    }

    startWithdrawalAmendmentTask(drafter: WithdrawalAmendmentTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeWithdrawalAmendmentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseWithdrawalAmendmentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimWithdrawalAmendmentTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeWithdrawalAmendmentTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateWithdrawalAmendment(amendment: WithdrawalAmendment): Observable<WithdrawalAmendment> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/${amendment.referenceNo}`;
        return this.http.put<WithdrawalAmendment>(url, amendment);
    }

    queryWithdrawalAmendmentTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedWithdrawalAmendmentTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledWithdrawalAmendmentTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/withdrawal-amendments/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // business


    // =================================================================================================================
    // WITHDRAWAL CANCELLATION
    // =================================================================================================================

    findWithdrawalCancellationByReferenceNo(referenceNo: string): Observable<WithdrawalCancellation> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/${referenceNo}`;
        return this.http.get<WithdrawalCancellation>(url);
    }

    findAssignedWithdrawalCancellations(filter: string, page: number): Observable<WithdrawalCancellationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<WithdrawalCancellationTaskSummaryResult>(url);
    }

    findPooledWithdrawalCancellations(filter: string, page: number): Observable<WithdrawalCancellationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<WithdrawalCancellationTaskSummaryResult>(url);
    }

    findRecordWithdrawalCancellations(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<WithdrawalCancellationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/withdrawal-cancellations/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<WithdrawalCancellationRecordSummaryResult>(url);
    }

    findWithdrawalCancellationTaskByTaskId(taskId: string): Observable<WithdrawalCancellationTaskSummary> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/view-task/${taskId}`;
        console.log(url);
        return this.http.get<WithdrawalCancellationTaskSummary>(url);
    }

    findWithdrawalCancellationRecordByRecordId(recordId: string): Observable<WithdrawalCancellationRecordSummary> {
        return this.http.get<WithdrawalCancellationRecordSummary>(
            this.ENDPOINT_API + '/withdrawal-cancellations/view-record/' + recordId
        );
    }

    findPagedWithdrawalCancellations(filter: string, page: number): Observable<WithdrawalCancellationResult> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/withdrawalCancellations?filter=${filter}&page=${page}`;
        return this.http.get<WithdrawalCancellationResult>(url);
    }

    startWithdrawalCancellationTask(drafter: WithdrawalCancellationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/start-task`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    completeWithdrawalCancellationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseWithdrawalCancellationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimWithdrawalCancellationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeWithdrawalCancellationTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateWithdrawalCancellation(cancellation: WithdrawalCancellation): Observable<WithdrawalCancellation> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/${cancellation.referenceNo}`;
        return this.http.put<WithdrawalCancellation>(url, cancellation);
    }

    queryWithdrawalCancellationTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countAssignedWithdrawalCancellationTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledWithdrawalCancellationTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/withdrawal-cancellations/count-pooled-task`;
        return this.http.get<number>(url);
    }

    // business

}
