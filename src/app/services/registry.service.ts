import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Contributor, ContributorResult} from "@app/shared/models/contributor.model";
import {environment} from "@app/environments/environment";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {ContributionCode, ContributionCodeResult} from "@app/shared/models/contribution-code.model";
import {
    ContributorRevision,
    ContributorRevisionRecordSummary,
    ContributorRevisionRecordSummaryResult,
    ContributorRevisionResult,
    ContributorRevisionTaskSummary,
    ContributorRevisionTaskSummaryResult
} from "@app/shared/models/contributor-revision.model";
import {UnitCode, UnitCodeResult} from "@app/shared/models/unit-code.model";
import {SectionCode, SectionCodeResult} from "@app/shared/models/section-code.model";
import {RankCode, RankCodeResult} from "@app/shared/models/rank-code.model";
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
import {ContributorRevisionSingleTaskStarter} from "@app/shared/models/contributor-revision-task-starter.model";
import {ContributionRevisionTaskStarter} from "@app/shared/models/contribution-revision-task-starter.model";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributorAuditResult} from "@app/shared/models/contributor-audit.model";
import {ContributorAccountEntry} from "@app/shared/models/contributor-account-entry.model";
import {
    ContributorAccountMonthlyClosingBalance
} from "@app/shared/models/contributor-account-monthly-closing-balance.model";
import {
    ContributorAccountYearlyClosingBalance
} from "@app/shared/models/contributor-account-yearly-closing-balance.model";
import {RevisionCode, RevisionCodeResult} from "@app/shared/models/revision-code.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {ContributorService, ContributorServiceResult} from "@app/shared/models/contributor-service.model";
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {ContributorServiceStatus} from "@app/shared/models/contributor-service-status.enum";
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {EosCode, EosCodeResult} from "@app/shared/models/eos-code.model";
import {DischargeCode, DischargeCodeResult} from "@app/shared/models/discharge-code.model";
import {
    ContributorServiceServiceDeclarationReviser
} from "@app/shared/models/contributor-service-service-declaration-reviser.model";
import {
    ContributorServiceHealthDeclarationReviser
} from "@app/shared/models/contributor-service-health-declaration-reviser.model";
import {ContributorServiceAuditResult} from "@app/shared/models/contributor-service-audit.model";
import {ContributorAccountAuditResult} from "@app/shared/models/contributor-account-audit.model";
import {MilitaryService} from "@app/shared/models/military-service.enum";
import {ContributorRevisionBundleTaskStarter} from "@app/shared/models/contributor-revision-bundle-task-starter.model";
import {Payment} from "@app/shared/models/payment.model";
import {PaymentTransaction} from "@app/shared/models/payment-transaction.model";
import {ContributorRevisionTransaction} from "@app/shared/models/contributor-revision-transaction.model";
import {
    ContributionInstruction,
    ContributionInstructionResult
} from "@app/shared/models/contribution-instruction.model";
import {InstructionCode, InstructionCodeResult} from "@app/shared/models/instruction-code.model";

@Injectable()
export class RegistryService {

    private ENDPOINT_API = `${environment.endpoint}/api/registry`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // DISCHARGE CODE
    // ============================================================================================

    findPagedDischargeCodes(filter: string, limit: number, page: number): Observable<DischargeCodeResult> {
        const url = `${this.ENDPOINT_API}/discharge-codes?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<DischargeCodeResult>(url);
    }

    findDischargeCodeById(id: number): Observable<DischargeCode> {
        const url = `${this.ENDPOINT_API}/discharge-codes/${id}`;
        return this.http.get<DischargeCode>(url);
    }

    findDischargeCodeByCode(code: string): Observable<DischargeCode> {
        const url = `${this.ENDPOINT_API}/discharge-codes/${code}`;
        return this.http.get<DischargeCode>(url);
    }

    lookupDischargeCodes(filter: string): Observable<DischargeCode[]> {
        const url = `${this.ENDPOINT_API}/discharge-codes/lookup?filter=${filter}`;
        return this.http.get<DischargeCode[]>(url);
    }

    saveDischargeCode(DischargeCode: DischargeCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/discharge-codes`;
        return this.http.post<ApplicationSuccess>(url, DischargeCode);
    }

    updateDischargeCode(DischargeCode: DischargeCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/discharge-codes/${DischargeCode.id}`;
        return this.http.put<ApplicationSuccess>(url, DischargeCode);
    }

    removeDischargeCode(DischargeCode: DischargeCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/discharge-codes/${DischargeCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // ============================================================================================
    // EOS CODE
    // ============================================================================================

    findPagedEosCodes(filter: string, limit: number, page: number): Observable<EosCodeResult> {
        const url = `${this.ENDPOINT_API}/eos-codes?filter=${filter}&limit=${limit}&page=${page}`;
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
    // SECTION CODE
    // ============================================================================================

    findPagedSectionCodes(filter: string, limit: number, page: number): Observable<SectionCodeResult> {
        const url = `${this.ENDPOINT_API}/section-codes?filter=${filter}&limit=${limit}&page=${page}`;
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

    findPagedUnitCodes(filter: string, limit: number, page: number): Observable<UnitCodeResult> {
        const url = `${this.ENDPOINT_API}/unit-codes?filter=${filter}&limit=${limit}&page=${page}`;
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
    // RANK CODE
    // ============================================================================================

    findPagedRankCodes(filter: string, limit: number, page: number): Observable<RankCodeResult> {
        const url = `${this.ENDPOINT_API}/rank-codes?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<RankCodeResult>(url);
    }

    findRankCodeById(id: number): Observable<RankCode> {
        const url = `${this.ENDPOINT_API}/rank-codes/${id}`;
        return this.http.get<RankCode>(url);
    }

    findRankCodeByCode(code: string): Observable<RankCode> {
        const url = `${this.ENDPOINT_API}/rank-codes/${code}`;
        return this.http.get<RankCode>(url);
    }

    findRankCodes(filter: string): Observable<RankCode[]> {
        const url = `${this.ENDPOINT_API}/rank-codes?filter=${filter}`;
        return this.http.get<RankCode[]>(url);
    }

    saveRankCode(rankCode: RankCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/rank-codes`;
        return this.http.post<ApplicationSuccess>(url, rankCode);
    }

    updateRankCode(rankCode: RankCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/rank-codes/${rankCode.id}`;
        return this.http.put<ApplicationSuccess>(url, rankCode);
    }

    removeRankCode(rankCode: RankCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/rank-codes/${rankCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // DORMANT CODE
    // ============================================================================================

    findPagedRevisionCodes(filter: string, limit: number, page: number): Observable<RevisionCodeResult> {
        const url = `${this.ENDPOINT_API}/revision-codes?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<RevisionCodeResult>(url);
    }

    lookupRevisionCodes(filter: string): Observable<RevisionCode[]> {
        const url = `${this.ENDPOINT_API}/revision-codes/lookup?filter=${filter}`;
        return this.http.get<RevisionCode[]>(url);
    }

    findRevisionCodeById(id: number): Observable<RevisionCode> {
        const url = `${this.ENDPOINT_API}/revision-codes/${id}`;
        return this.http.get<RevisionCode>(url);
    }

    findRevisionCodeByCode(code: string): Observable<RevisionCode> {
        const url = `${this.ENDPOINT_API}/revision-codes/${code}`;
        return this.http.get<RevisionCode>(url);
    }

    saveRevisionCode(revisionCode: RevisionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/revision-codes`;
        return this.http.post<ApplicationSuccess>(url, revisionCode);
    }

    updateRevisionCode(revisionCode: RevisionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/revision-codes/${revisionCode.id}`;
        return this.http.put<ApplicationSuccess>(url, revisionCode);
    }

    removeRevisionCode(revisionCode: RevisionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/revision-codes/${revisionCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // INSTRUCTION CODE
    // ============================================================================================

    findPagedInstructionCodes(filter: string, limit: number, page: number): Observable<InstructionCodeResult> {
        const url = `${this.ENDPOINT_API}/instruction-codes?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<InstructionCodeResult>(url);
    }

    lookupInstructionCodes(filter: string): Observable<InstructionCode[]> {
        const url = `${this.ENDPOINT_API}/instruction-codes/lookup?filter=${filter}`;
        return this.http.get<InstructionCode[]>(url);
    }

    findInstructionCodeById(id: number): Observable<InstructionCode> {
        const url = `${this.ENDPOINT_API}/instruction-codes/${id}`;
        return this.http.get<InstructionCode>(url);
    }

    findInstructionCodeByCode(code: string): Observable<InstructionCode> {
        const url = `${this.ENDPOINT_API}/instruction-codes/${code}`;
        return this.http.get<InstructionCode>(url);
    }

    saveInstructionCode(instructionCode: InstructionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/instruction-codes`;
        return this.http.post<ApplicationSuccess>(url, instructionCode);
    }

    updateInstructionCode(instructionCode: InstructionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/instruction-codes/${instructionCode.id}`;
        return this.http.put<ApplicationSuccess>(url, instructionCode);
    }

    removeInstructionCode(instructionCode: InstructionCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/instruction-codes/${instructionCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // CONTRIBUTION CODE
    // ============================================================================================

    findPagedContributionCodes(filter: string, limit: number, page: number): Observable<ContributionCodeResult> {
        const url = `${this.ENDPOINT_API}/contribution-codes?filter=${filter}&limit=${limit}&page=${page}`;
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

    findPagedContributors(filter: string, militaryService: MilitaryService, contributorStatus: ContributorStatus, limit: number, page: number): Observable<ContributorResult> {
        // Corrected URL:
        const url = encodeURI(`${this.ENDPOINT_API}/contributors?filter=${filter}&militaryService=${militaryService}&contributorStatus=${contributorStatus}&limit=${limit}&page=${page}`);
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

    // contributor accounts
    findContributorAccounts(contributor: Contributor): Observable<ContributorAccount[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-accounts`);
        return this.http.get<ContributorAccount[]>(url);
    }

    // contributor services
    findContributorServices(contributor: Contributor): Observable<ContributorService[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-services`);
        return this.http.get<ContributorService[]>(url);
    }

    // audits
    findPagedContributorAudits(fromDate: Date, toDate: Date, contributor: Contributor, limit: number, page: number): Observable<ContributorAuditResult> {
        let url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-audits?`;
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        url += '&page=' + page;
        return this.http.get<ContributorAuditResult>(url);
    }

    // contributions
    findContributions(contributor: Contributor): Observable<Contribution[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributions`);
        return this.http.get<Contribution[]>(url);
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

    updateContributorBeneficiary(contributor: Contributor, beneficiary: ContributorBeneficiary): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-beneficiaries/${beneficiary.id}`;
        return this.http.put<ApplicationSuccess>(url, beneficiary);
    }

    deleteContributorBeneficiary(contributor: Contributor, beneficiary: ContributorBeneficiary): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/contributor-beneficiaries/${beneficiary.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business
    reviseContributor(contributor: Contributor): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributors/${contributor.uuid}/revise`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    // =================================================================================================================
    // CONTRIBUTOR SERVICE
    // =================================================================================================================

    findPagedContributorServices(filter: string, serviceStatus: ContributorServiceStatus, limit: number, page: number): Observable<ContributorServiceResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services?filter=${filter}&serviceStatus=${serviceStatus}&limit=${limit}&page=${page}`);
        return this.http.get<ContributorServiceResult>(url);
    }

    lookupContributorServices(filter: string): Observable<ContributorService[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services/lookup?filter=${filter}`);
        return this.http.get<ContributorService[]>(url);
    }

    findContributorServiceByUuid(uuid: string): Observable<ContributorService> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services/${uuid}`);
        return this.http.get<ContributorService>(url);
    }

    findContributorAccountsByService(service: ContributorService): Observable<ContributorAccount[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services/${service.uuid}/contributor-accounts`);
        return this.http.get<ContributorAccount[]>(url);
    }

    // audits
    findPagedContributorServiceAudits(fromDate: Date, toDate: Date, service: ContributorService, limit: number, page: number): Observable<ContributorServiceAuditResult> {
        let url = `${this.ENDPOINT_API}/contributor-services/${service.uuid}/contributor-service-audits?`;
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        url += '&page=' + page;
        return this.http.get<ContributorServiceAuditResult>(url);
    }

    // business
    reviseContributorServiceServiceDeclaration(service: ContributorService, reviser: ContributorServiceServiceDeclarationReviser): Observable<ApplicationSuccess> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services/${service.uuid}/revise-service-declaration`);
        return this.http.post<ApplicationSuccess>(url, reviser);
    }

    reviseContributorServiceHealthDeclaration(service: ContributorService, reviser: ContributorServiceHealthDeclarationReviser): Observable<ApplicationSuccess> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-services/${service.uuid}/revise-health-declaration`);
        return this.http.post<ApplicationSuccess>(url, reviser);
    }

    // =================================================================================================================
    // CONTRIBUTOR ACCOUNT
    // =================================================================================================================

    findPagedContributorAccounts(filter: string, accountStatus: ContributorAccountStatus, limit: number, page: number): Observable<ContributorAccountResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts?filter=${filter}&accountStatus=${accountStatus}&limit=${limit}&page=${page}`);
        return this.http.get<ContributorAccountResult>(url);
    }

    findPagedPredormantContributorAccounts(filter: string, limit: number, page: number): Observable<ContributorAccountResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/predormant?filter=${filter}&limit=${limit}&page=${page}`);
        return this.http.get<ContributorAccountResult>(url);
    }

    findPagedDormantContributorAccounts(filter: string, limit: number, page: number): Observable<ContributorAccountResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/dormant?filter=${filter}&limit=${limit}&page=${page}`);
        return this.http.get<ContributorAccountResult>(url);
    }

    findDormantContributorAccounts(declarationDate: Date): Observable<ContributorAccount[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/dormant-by-date?declarationDate=${formatDate(declarationDate)}`);
        return this.http.get<ContributorAccount[]>(url);
    }

    lookupContributorAccounts(filter: string): Observable<ContributorAccount[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/lookup?filter=${filter}`);
        return this.http.get<ContributorAccount[]>(url);
    }

    findContributorAccountByUuid(uuid: string): Observable<ContributorAccount> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${uuid}`);
        return this.http.get<ContributorAccount>(url);
    }

    findContributionInstructions(account: ContributorAccount): Observable<ContributionInstruction[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/contribution-instructions`);
        return this.http.get<ContributionInstruction[]>(url);
    }

    findWithdrawals(account: ContributorAccount): Observable<Withdrawal[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/withdrawals`);
        return this.http.get<Withdrawal[]>(url);
    }

    findCurrentContributorAccountEntries(account: ContributorAccount): Observable<ContributorAccountEntry[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/contributor-account-entries/current`);
        return this.http.get<ContributorAccountEntry[]>(url);
    }

    findYearlyContributorAccountEntries(year: number, account: ContributorAccount): Observable<ContributorAccountEntry[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/contributor-account-entries/yearly?year=${year}`);
        return this.http.get<ContributorAccountEntry[]>(url);
    }

    // audits
    findPagedContributorAccountAudits(fromDate: Date, toDate: Date, account: ContributorAccount, limit: number, page: number): Observable<ContributorAccountAuditResult> {
        let url = `${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/contributor-account-audits?`;
        url += fromDate ? `fromDate=` + formatDate(fromDate) : `fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        url += '&limit=' + limit;
        url += '&page=' + page;
        return this.http.get<ContributorAccountAuditResult>(url);
    }

    // monthly/yearly balances
    findContributorAccountMonthlyClosingBalancesAction(account: ContributorAccount): Observable<ContributorAccountMonthlyClosingBalance[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/contributor-account-monthly-closing-balances`);
        return this.http.get<ContributorAccountMonthlyClosingBalance[]>(url);
    }

    findContributorAccountYearlyClosingBalancesAction(account: ContributorAccount): Observable<ContributorAccountYearlyClosingBalance[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/contributor-account-yearly-closing-balances`);
        return this.http.get<ContributorAccountYearlyClosingBalance[]>(url);
    }

    // business
    reviseContributorAccount(account: ContributorAccount): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-accounts/${account.uuid}/revise`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    // =================================================================================================================
    // CONTRIBUTION INSTRUCTION
    // =================================================================================================================

    findPagedContributionInstructions(filter: string, limit: number, page: number): Observable<ContributionInstructionResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contribution-instructions?filter=${filter}&limit=${limit}&page=${page}`);
        return this.http.get<ContributionInstructionResult>(url);
    }

    // =================================================================================================================
    // CONTRIBUTOR REVISION
    // =================================================================================================================

    findContributorRevisionByReferenceNo(referenceNo: string): Observable<ContributorRevision> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${referenceNo}`;
        return this.http.get<ContributorRevision>(url);
    }

    findAssignedContributorRevisions(filter: string, limit: number, page: number): Observable<ContributorRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorRevisionTaskSummaryResult>(url);
    }

    findPooledContributorRevisions(filter: string, limit: number, page: number): Observable<ContributorRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorRevisionTaskSummaryResult>(url);
    }

    findArchivedContributorRevisions(filter: string, fromDate: Date, toDate: Date, limit: number, page: number): Observable<ContributorRevisionRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contributor-revisions/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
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

    findPagedContributorRevisions(filter: string, limit: number, page: number): Observable<ContributorRevisionResult> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/contributorRevisions?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributorRevisionResult>(url);
    }

    startSingleContributorRevisionTask(revision: ContributorRevisionSingleTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/start-single-task`;
        return this.http.post<ApplicationSuccess>(url, revision);
    }

    startBundleContributorRevisionTask(revision: ContributorRevisionBundleTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/start-bundle-task`;
        const formData = new FormData();
        formData.append("file", revision.file);
        return this.http.post<ApplicationSuccess>(url, formData);
    }

    completeContributorRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributorRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributorRevisionTask(taskIds: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/claim-task/${taskIds}`;
        return this.http.post<ApplicationSuccess>(url, null);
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

    countContributorRevisionTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/task-count`;
        return this.http.get<TaskCount>(url);
    }

    // business
    downloadContributorRevisionTemplate(): Observable<ArrayBuffer> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/generate-template`;
        return this.http.get(url, {
            responseType: 'arraybuffer',
            headers: new HttpHeaders().append('Content-Type', 'application/json')
        });
    }

    // transactions
    findContributorRevisionTransactions(revision: ContributorRevision): Observable<ContributorRevisionTransaction[]> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.uuid}/contributor-revision-transactions`;
        return this.http.get<ContributorRevisionTransaction[]>(url);
    }

    addContributorRevisionTransaction(revision: ContributorRevision, transaction: ContributorRevisionTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.uuid}/contributor-revision-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateContributorRevisionTransaction(revision: ContributorRevision, transaction: ContributorRevisionTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/${revision.uuid}/contributor-revision-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteContributorRevisionTransaction(revision: ContributorRevision, transaction: ContributorRevisionTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions//${revision.uuid}/contributor-revision-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // =================================================================================================================
    // CONTRIBUTION REVISION
    // =================================================================================================================

    findContributionRevisionByReferenceNo(referenceNo: string): Observable<ContributionRevision> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/${referenceNo}`;
        return this.http.get<ContributionRevision>(url);
    }

    findAssignedContributionRevisions(filter: string, limit: number, page: number): Observable<ContributionRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionRevisionTaskSummaryResult>(url);
    }

    findPooledContributionRevisions(filter: string, limit: number, page: number): Observable<ContributionRevisionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionRevisionTaskSummaryResult>(url);
    }

    findArchivedContributionRevisions(filter: string, fromDate: Date, toDate: Date, limit: number, page: number): Observable<ContributionRevisionRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contribution-revisions/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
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

    findPagedContributionRevisions(filter: string, limit: number, page: number): Observable<ContributionRevisionResult> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/contributionRevisions?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionRevisionResult>(url);
    }

    startSingleContributionRevisionTask(starter: ContributionRevisionTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    startBundleContributionRevisionTask(file: File): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributor-revisions/start-bundle-task`;
        const formData = new FormData();
        formData.append("file", file);
        return this.http.post<ApplicationSuccess>(url, formData);
    }

    completeContributionRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributionRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributionRevisionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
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

    countContributionRevisionTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contribution-revisions/task-count`;
        return this.http.get<TaskCount>(url);
    }


    // business


}
