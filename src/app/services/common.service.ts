import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {StateCode, StateCodeResult} from '../shared/models/state-code.model';
import {CountryCode, CountryCodeResult} from '../shared/models/country-code.model';
import {environment} from "@app/environments/environment";

@Injectable()
export class CommonService {

    private ENDPOINT_API = `${environment.endpoint}/api/common`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // COUNTRY CODE
    // ============================================================================================

    findPagedCountryCodes(filter: string, page: number): Observable<CountryCodeResult> {
        const url = `${this.ENDPOINT_API}/country-codes?filter=${filter}&page=${page}`;
        return this.http.get<CountryCodeResult>(url);
    }

    findCountryCodeById(id: number): Observable<CountryCode> {
        const url = `${this.ENDPOINT_API}/country-codes/${id}`;
        return this.http.get<CountryCode>(url);
    }

    findCountryCodes(filter: string): Observable<CountryCode[]> {
        const url = `${this.ENDPOINT_API}/country-codes?filter=${filter}`;
        return this.http.get<CountryCode[]>(url);
    }

    saveCountryCode(countryCode: CountryCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/country-codes`;
        return this.http.post<ApplicationSuccess>(url, countryCode);
    }

    updateCountryCode(countryCode: CountryCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/country-codes/${countryCode.id}`;
        return this.http.put<ApplicationSuccess>(url, countryCode);
    }

    removeCountryCode(countryCode: CountryCode): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/country-codes/${countryCode.id}`;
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
}

