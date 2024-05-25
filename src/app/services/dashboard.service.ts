import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {DashboardMetric} from '../shared/models/dashboard-model';
import {environment} from "@app/environments/environment";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {DashboardPage, DashboardPageResult} from "@app/shared/models/dashboard-page.model";
import {FrontdeskDashboardMetric} from "@app/shared/models/frontdesk-dashboard-model";
import {
    ApplicationNotification,
    ApplicationNotificationResult
} from "@app/shared/models/application-notification.model";
import {UserProfile} from "@app/shared/models/user-profile.model";
import {MsdDashboardMetric} from "@app/shared/models/msd-dashboard-model";

@Injectable()
export class DashboardService {

    private ENDPOINT_API = `${environment.endpoint}/api/dashboard`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // FRONTDESK
    // ============================================================================================

    findFrontdeskDashboardMetrics(): Observable<FrontdeskDashboardMetric[]> {
        const url = `${this.ENDPOINT_API}/frontdesk-dashboard-metrics`;
        return this.http.get<FrontdeskDashboardMetric[]>(url);
    }

    // ============================================================================================
    // MSD
    // ============================================================================================

    findMsdDashboardMetrics(): Observable<MsdDashboardMetric[]> {
        const url = `${this.ENDPOINT_API}/msd-dashboard-metrics`;
        return this.http.get<MsdDashboardMetric[]>(url);
    }

    // ============================================================================================
    // USER PROFILE
    // ============================================================================================

    findMyUserProfile(): Observable<UserProfile> {
        const url = `${this.ENDPOINT_API}/user-profiles/mine`;
        return this.http.get<UserProfile>(url);
    }

    updateMyUserProfile(profile: UserProfile): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-profiles/mine`;
        return this.http.put<ApplicationSuccess>(url, profile);
    }

    // ============================================================================================
    // DASHBOARD PAGE
    // ============================================================================================

    findPagedDashboardPages(filter: string, page: number): Observable<DashboardPageResult> {
        const url = `${this.ENDPOINT_API}/dashboard-pages?filter=${filter}&page=${page}`;
        return this.http.get<DashboardPageResult>(url);
    }

    lookupDashboardPages(filter: string): Observable<DashboardPage[]> {
        const url = `${this.ENDPOINT_API}/dashboard-pages/lookup?filter=${filter}`;
        return this.http.get<DashboardPage[]>(url);
    }

    findDashboardPageByCode(code: string): Observable<DashboardPage> {
        const url = `${this.ENDPOINT_API}/dashboard-pages/${code}`;
        return this.http.get<DashboardPage>(url);
    }

    saveDashboardPage(dashboardPage: DashboardPage): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dashboard-pages`;
        return this.http.post<ApplicationSuccess>(url, dashboardPage);
    }

    updateDashboardPage(dashboardPage: DashboardPage): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dashboard-pages/${dashboardPage.id}`;
        return this.http.put<ApplicationSuccess>(url, dashboardPage);
    }

    removeDashboardPage(dashboardPage: DashboardPage): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/dashboard-pages/${dashboardPage.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    getDashboard(): Observable<DashboardMetric> {
        console.log('getDashboard');
        const url = `${this.ENDPOINT_API}/dashboard`;
        return this.http.get<DashboardMetric>(url);
    }

    findLatestApplicationNotifications(): Observable<ApplicationNotification[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notifications/latest`);
        return this.http.get<ApplicationNotification[]>(url);
    }

    dismissLatestApplicationNotifications(): Observable<ApplicationSuccess> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notifications/dismiss-latest`);
        return this.http.post<ApplicationSuccess>(url, null);
    }

    dismissApplicationNotification(notification: ApplicationNotification): Observable<ApplicationSuccess> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notifications/${notification.uuid}/dismiss`);
        return this.http.post<ApplicationSuccess>(url, null);
    }

    findPagedApplicationNotifications(filter: string, page: number): Observable<ApplicationNotificationResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notifications?filter=${filter}&page=${page}`);
        return this.http.get<ApplicationNotificationResult>(url);
    }
}
