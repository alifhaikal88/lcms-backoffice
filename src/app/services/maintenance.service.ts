import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {Day} from "@app/shared/models/day.model";
import {Event, EventResult} from "@app/shared/models/event.model";
import {EventCallback} from "@app/shared/models/event-callback.model";

@Injectable()
export class MaintenanceService {

    private ENDPOINT_API = `${environment.endpoint}/api/maintenance`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // EVENT
    // ============================================================================================

    findPagedEvents(filter: string, page: number): Observable<EventResult> {
        const url = `${this.ENDPOINT_API}/events?filter=${filter}&page=${page}`;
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

    updateDay(day: Day): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/days/${day.code}`;
        return this.http.put<ApplicationSuccess>(url, day);
    }
}
