import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {Event, EventResult} from "@app/shared/models/event.model";
import {EventCallback} from "@app/shared/models/event-callback.model";
import {BusinessDay} from "@app/shared/models/business-day.model";

@Injectable()
export class MaintenanceService {

    private ENDPOINT_API = `${environment.endpoint}/api/maintenance`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // EVENT
    // ============================================================================================

    findPagedEvents(filter: string, limit: number, page: number): Observable<EventResult> {
        const url = `${this.ENDPOINT_API}/events?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<EventResult>(url);
    }

    findEventById(id: number): Observable<Event> {
        const url = `${this.ENDPOINT_API}/events/${id}`;
        return this.http.get<Event>(url);
    }

    findEventByCode(code: string): Observable<Event> {
        const url = `${this.ENDPOINT_API}/events/${code}`;
        return this.http.get<Event>(url);
    }

    updateEvent(event: Event): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/events/${event.code}`;
        return this.http.put<ApplicationSuccess>(url, event);
    }

    // callbacks

    findEventCallbacks(event: Event): Observable<EventCallback[]> {
        const url = `${this.ENDPOINT_API}/events/${event.code}/event-callbacks`;
        return this.http.get<EventCallback[]>(url);
    }

    addEventCallback(event: Event, entry: EventCallback): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/events/${event.code}/event-callbacks`;
        return this.http.post<ApplicationSuccess>(url, entry);
    }

    updateEventCallback(event: Event, entry: EventCallback): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/events/${event.code}/event-callbacks/${entry.id}`;
        return this.http.put<ApplicationSuccess>(url, entry);
    }

    deleteEventCallback(event: Event, entry: EventCallback): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/events/${event.code}/event-callbacks/${entry.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // ============================================================================================
    // BUSINESSDAY
    // ============================================================================================

    findBusinessDays(month: number, year: number): Observable<BusinessDay[]> {
        const url = `${this.ENDPOINT_API}/business-days?month=${month}&year=${year}`;
        return this.http.get<BusinessDay[]>(url);
    }

    findBusinessDayByUuid(uuid: string): Observable<BusinessDay> {
        const url = `${this.ENDPOINT_API}/business-days/${uuid}`;
        return this.http.get<BusinessDay>(url);
    }

    updateBusinessDay(day: BusinessDay): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/business-days/${day.uuid}`;
        return this.http.put<ApplicationSuccess>(url, day);
    }
}
