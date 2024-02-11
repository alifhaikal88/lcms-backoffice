import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {Day, DayResult} from "@app/shared/models/day.model";

@Injectable()
export class MaintenanceService {

    private ENDPOINT_API = `${environment.endpoint}/api/maintenance`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // DAY
    // ============================================================================================

    findDays(month: number, year: number): Observable<Day[]> {
        const url = `${this.ENDPOINT_API}/days?month=${month}&year=${year}`;
        return this.http.get<Day[]>(url);
    }

    findDayById(id: number): Observable<Day> {
        const url = `${this.ENDPOINT_API}/days/${id}`;
        return this.http.get<Day>(url);
    }

    findDayByCode(code: string): Observable<Day> {
        const url = `${this.ENDPOINT_API}/days/${code}`;
        return this.http.get<Day>(url);
    }

    saveDay(day: Day): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/days`;
        return this.http.post<ApplicationSuccess>(url, day);
    }

    updateDay(day: Day): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/days/${day.id}`;
        return this.http.put<ApplicationSuccess>(url, day);
    }

    removeDay(day: Day): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/days/${day.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }
}
