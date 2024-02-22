import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {StateCode, StateCodeResult} from '../shared/models/state-code.model';
import {environment} from "@app/environments/environment";
import {Department, DepartmentResult} from "@app/shared/models/department.model";
import {CountryCode, CountryCodeResult} from "@app/shared/models/country-code.model";
import {BankCode, BankCodeResult} from "@app/shared/models/bank-code.model";
import {UniversityCode, UniversityCodeResult} from "@app/shared/models/university-code.model";
import {AccountCode, AccountCodeResult} from "@app/shared/models/account-code.model";
import {BusinessMonth, BusinessMonthResult} from "@app/shared/models/business-month.model";
import {BusinessYear, BusinessYearResult} from "@app/shared/models/business-year.model";

@Injectable()
export class CommonService {

    private ENDPOINT_API = `${environment.endpoint}/api/common`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // DEPARTMENT
    // ============================================================================================

    findPagedDepartments(filter: string, page: number): Observable<DepartmentResult> {
        const url = `${this.ENDPOINT_API}/departments?filter=${filter}&page=${page}`;
        return this.http.get<DepartmentResult>(url);
    }

    findDepartmentById(id: number): Observable<Department> {
        const url = `${this.ENDPOINT_API}/departments/${id}`;
        return this.http.get<Department>(url);
    }

    findDepartmentByCode(code: string): Observable<Department> {
        const url = `${this.ENDPOINT_API}/departments/${code}`;
        return this.http.get<Department>(url);
    }

    findDepartments(filter: string): Observable<Department[]> {
        const url = `${this.ENDPOINT_API}/departments?filter=${filter}`;
        return this.http.get<Department[]>(url);
    }

    saveDepartment(department: Department): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/departments`;
        return this.http.post<ApplicationSuccess>(url, department);
    }

    updateDepartment(department: Department): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/departments/${department.id}`;
        return this.http.put<ApplicationSuccess>(url, department);
    }

    removeDepartment(department: Department): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/departments/${department.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // COUNTRY CODE
    // ============================================================================================

    findPagedCountryCodes(filter: string, page: number): Observable<CountryCodeResult> {
        const url = `${this.ENDPOINT_API}/departments?filter=${filter}&page=${page}`;
        return this.http.get<CountryCodeResult>(url);
    }

    findCountryCodeById(id: number): Observable<CountryCode> {
        const url = `${this.ENDPOINT_API}/departments/${id}`;
        return this.http.get<CountryCode>(url);
    }

    findCountryCodes(filter: string): Observable<CountryCode[]> {
        const url = `${this.ENDPOINT_API}/departments?filter=${filter}`;
        return this.http.get<CountryCode[]>(url);
    }

    saveCountryCode(countryCode: CountryCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/departments`;
        return this.http.post<ApplicationSuccess>(url, countryCode);
    }

    updateCountryCode(countryCode: CountryCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/departments/${countryCode.id}`;
        return this.http.put<ApplicationSuccess>(url, countryCode);
    }

    removeCountryCode(countryCode: CountryCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/departments/${countryCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // STATE CODE
    // ============================================================================================

    findPagedStateCodes(filter: string, page: number): Observable<StateCodeResult> {
        const url = `${this.ENDPOINT_API}/state-codes?filter=${filter}&page=${page}`;
        return this.http.get<StateCodeResult>(url);
    }

    findStateCodeByCode(id: number): Observable<StateCode> {
        const url = `${this.ENDPOINT_API}/state-codes/${id}`;
        return this.http.get<StateCode>(url);
    }

    findStateCodes(filter: string): Observable<StateCode[]> {
        const url = `${this.ENDPOINT_API}/state-codes?filter=${filter}`;
        return this.http.get<StateCode[]>(url);
    }

    saveStateCode(stateCode: StateCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/state-codes`;
        return this.http.post<ApplicationSuccess>(url, stateCode);
    }

    updateStateCode(stateCode: StateCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/state-codes/${stateCode.id}`;
        return this.http.put<ApplicationSuccess>(url, stateCode);
    }

    removeStateCode(stateCode: StateCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/state-codes/${stateCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // BANK CODE
    // ============================================================================================

    findPagedBankCodes(filter: string, page: number): Observable<BankCodeResult> {
        const url = `${this.ENDPOINT_API}/bank-codes?filter=${filter}&page=${page}`;
        return this.http.get<BankCodeResult>(url);
    }

    findBankCodeById(id: number): Observable<BankCode> {
        const url = `${this.ENDPOINT_API}/bank-codes/${id}`;
        return this.http.get<BankCode>(url);
    }

    findBankCodeByCode(code: string): Observable<BankCode> {
        const url = `${this.ENDPOINT_API}/bank-codes/${code}`;
        return this.http.get<BankCode>(url);
    }

    findBankCodes(filter: string): Observable<BankCode[]> {
        const url = `${this.ENDPOINT_API}/bank-codes?filter=${filter}`;
        return this.http.get<BankCode[]>(url);
    }

    saveBankCode(bankCode: BankCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/bank-codes`;
        return this.http.post<ApplicationSuccess>(url, bankCode);
    }

    updateBankCode(bankCode: BankCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/bank-codes/${bankCode.id}`;
        return this.http.put<ApplicationSuccess>(url, bankCode);
    }

    removeBankCode(bankCode: BankCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/bank-codes/${bankCode.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // ACCOUNT CODE
    // ============================================================================================

    findPagedAccountCodes(filter: string, page: number): Observable<AccountCodeResult> {
        const url = `${this.ENDPOINT_API}/account-codes?filter=${filter}&page=${page}`;
        return this.http.get<AccountCodeResult>(url);
    }

    findAccountCodeById(id: number): Observable<AccountCode> {
        const url = `${this.ENDPOINT_API}/account-codes/${id}`;
        return this.http.get<AccountCode>(url);
    }

    findAccountCodeByCode(code: string): Observable<AccountCode> {
        const url = `${this.ENDPOINT_API}/account-codes/${code}`;
        return this.http.get<AccountCode>(url);
    }

    findAccountCodes(filter: string): Observable<AccountCode[]> {
        const url = `${this.ENDPOINT_API}/account-codes?filter=${filter}`;
        return this.http.get<AccountCode[]>(url);
    }

    saveAccountCode(accountCode: AccountCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/account-codes`;
        return this.http.post<ApplicationSuccess>(url, accountCode);
    }

    updateAccountCode(accountCode: AccountCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/account-codes/${accountCode.id}`;
        return this.http.put<ApplicationSuccess>(url, accountCode);
    }

    removeAccountCode(accountCode: AccountCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/account-codes/${accountCode.id}`;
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

    findUniversityCodes(filter: string): Observable<UniversityCode[]> {
        const url = `${this.ENDPOINT_API}/university-codes?filter=${filter}`;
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
    // BUSINESS YEAR
    // ============================================================================================

    findPagedBusinessYears(filter: string, page: number): Observable<BusinessYearResult> {
        const url = `${this.ENDPOINT_API}/business-years?filter=${filter}&page=${page}`;
        return this.http.get<BusinessYearResult>(url);
    }

    lookupBusinessYears(filter: string): Observable<BusinessYear[]> {
        const url = `${this.ENDPOINT_API}/business-years/lookup?filter=${filter}`;
        return this.http.get<BusinessYear[]>(url);
    }

    findBusinessYearByCode(code: string): Observable<BusinessYear> {
        const url = `${this.ENDPOINT_API}/business-years/${code}`;
        return this.http.get<BusinessYear>(url);
    }

    updateBusinessYear(businessYear: BusinessYear): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/business-years/${businessYear.id}`;
        return this.http.put<ApplicationSuccess>(url, businessYear);
    }

    removeBusinessYear(businessYear: BusinessYear): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/business-years/${businessYear.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // months
    findBusinessMonths(year:BusinessYear): Observable<BusinessMonth[]> {
        const url = `${this.ENDPOINT_API}/business-years/${year.code}/business-months`;
        return this.http.get<BusinessMonth[]>(url);
    }

    // ============================================================================================
    // BUSINESS MONTH
    // ============================================================================================

    findPagedBusinessMonths(filter: string, page: number): Observable<BusinessMonthResult> {
        const url = `${this.ENDPOINT_API}/business-months?filter=${filter}&page=${page}`;
        return this.http.get<BusinessMonthResult>(url);
    }

    lookupBusinessMonths(filter: string): Observable<BusinessMonth[]> {
        const url = `${this.ENDPOINT_API}/business-months/lookup?filter=${filter}`;
        return this.http.get<BusinessMonth[]>(url);
    }

    findBusinessMonthByCode(code: string): Observable<BusinessMonth> {
        const url = `${this.ENDPOINT_API}/business-months/${code}`;
        return this.http.get<BusinessMonth>(url);
    }

    saveBusinessMonth(businessMonth: BusinessMonth): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/business-months`;
        return this.http.post<ApplicationSuccess>(url, businessMonth);
    }

    updateBusinessMonth(businessMonth: BusinessMonth): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/business-months/${businessMonth.id}`;
        return this.http.put<ApplicationSuccess>(url, businessMonth);
    }

    removeBusinessMonth(businessMonth: BusinessMonth): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/business-months/${businessMonth.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

}

