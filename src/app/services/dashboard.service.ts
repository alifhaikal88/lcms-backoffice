import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from "@app/environments/environment";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {DashboardPage, DashboardPageResult} from "@app/shared/models/dashboard-page.model";
import {
    ApplicationNotification,
    ApplicationNotificationResult
} from "@app/shared/models/application-notification.model";
import {UserProfile} from "@app/shared/models/user-profile.model";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {TaskMetric} from "@app/shared/models/task-metric.model";
import {DashboardPayment} from "@app/shared/models/dashboard-payment.model";
import {NumberMetric} from "@app/shared/models/number-metric.model";
import {PaymentBudgetMetric} from "@app/shared/models/payment-budget-metric.model";
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {ContributorMetric} from "@app/shared/models/contributor-metric.model";
import {TaskLeaderboardMetric} from "@app/shared/models/task-leaderboard-metric.model";
import {QueueLeaderboardMetric} from "@app/shared/models/queue-leaderboard-metric.model";
import {DormantLeaderboardMetric} from "@app/shared/models/dormant-leaderboard-metric.model";
import {ContributorTrendMetric} from "@app/shared/models/contributor-trend-metric.model";

@Injectable()
export class DashboardService {

    private ENDPOINT_API = `${environment.endpoint}/api/dashboard`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // FRONTDESK
    // ============================================================================================

    findFrontdeskTaskSummaryMetrics(): Observable<TaskSummaryMetric[]> {
        const url = `${this.ENDPOINT_API}/frontdesk-task-summary-metrics`;
        return this.http.get<TaskSummaryMetric[]>(url);
    }

    // ============================================================================================
    // ITMD
    // ============================================================================================

    findItmdNumberMetrics(): Observable<NumberMetric[]> {
        const url = `${this.ENDPOINT_API}/itmd-number-metrics`;
        return this.http.get<NumberMetric[]>(url);
    }

    findItmdTaskSummaryMetrics(): Observable<TaskSummaryMetric[]> {
        const url = `${this.ENDPOINT_API}/itmd-task-summary-metrics`;
        return this.http.get<TaskSummaryMetric[]>(url);
    }

    findItmdTaskMetrics(): Observable<TaskMetric[]> {
        const url = `${this.ENDPOINT_API}/itmd-task-metrics`;
        return this.http.get<TaskMetric[]>(url);
    }

    // ============================================================================================
    // MSD
    // ============================================================================================

    findMsdContributorMetric(): Observable<ContributorMetric> {
        const url = `${this.ENDPOINT_API}/msd-contributor-metric`;
        return this.http.get<ContributorMetric>(url);
    }

    findMsdContributorTrendMetric(): Observable<ContributorTrendMetric> {
        const url = `${this.ENDPOINT_API}/msd-contributor-trend-metric`;
        return this.http.get<ContributorTrendMetric>(url);
    }

    findMsdContributorRankMetrics(): Observable<NumberMetric[]> {
        const url = `${this.ENDPOINT_API}/msd-contributor-rank-metrics`;
        return this.http.get<NumberMetric[]>(url);
    }

    findMsdWithdrawalTaskLeaderboardMetric(): Observable<TaskLeaderboardMetric> {
        const url = `${this.ENDPOINT_API}/msd-withdrawal-task-leaderboard-metric`;
        return this.http.get<TaskLeaderboardMetric>(url);
    }

    findMsdDormantLeaderboardMetric(): Observable<DormantLeaderboardMetric> {
        const url = `${this.ENDPOINT_API}/msd-dormant-leaderboard-metric`;
        return this.http.get<DormantLeaderboardMetric>(url);
    }

    findMsdSmsQueueLeaderboardLeaderboardMetric(): Observable<QueueLeaderboardMetric> {
        const url = `${this.ENDPOINT_API}/msd-sms-notification-queue-leaderboard-metric`;
        return this.http.get<QueueLeaderboardMetric>(url);
    }

    findMsdEmailQueueLeaderboardLeaderboardMetric(): Observable<QueueLeaderboardMetric> {
        const url = `${this.ENDPOINT_API}/msd-email-notification-queue-leaderboard-metric`;
        return this.http.get<QueueLeaderboardMetric>(url);
    }

    findMsdApplicationQueueLeaderboardLeaderboardMetric(): Observable<QueueLeaderboardMetric> {
        const url = `${this.ENDPOINT_API}/msd-application-notification-queue-leaderboard-metric`;
        return this.http.get<QueueLeaderboardMetric>(url);
    }

    findMsdTodayPaymentBudget(): Observable<PaymentBudgetMetric> {
        const url = `${this.ENDPOINT_API}/msd-today-payment-budget-metric`;
        return this.http.get<PaymentBudgetMetric>(url);
    }

    findMsdRecentPaymentBudgets(): Observable<PaymentBudget[]> {
        const url = `${this.ENDPOINT_API}/msd-recent-payment-budgets`;
        return this.http.get<PaymentBudget[]>(url);
    }

    findMsdNumberMetrics(): Observable<NumberMetric[]> {
        const url = `${this.ENDPOINT_API}/msd-number-metrics`;
        return this.http.get<NumberMetric[]>(url);
    }

    findMsdTaskSummaryMetrics(): Observable<TaskSummaryMetric[]> {
        const url = `${this.ENDPOINT_API}/msd-task-summary-metrics`;
        return this.http.get<TaskSummaryMetric[]>(url);
    }

    findMsdTaskMetrics(): Observable<TaskMetric[]> {
        const url = `${this.ENDPOINT_API}/msd-task-metrics`;
        return this.http.get<TaskMetric[]>(url);
    }

    findRecentDashboardWithdrawals(): Observable<DashboardWithdrawal[]> {
        const url = `${this.ENDPOINT_API}/recent-withdrawals`;
        return this.http.get<DashboardWithdrawal[]>(url);
    }

    findRecentInServiceDashboardWithdrawals(): Observable<DashboardWithdrawal[]> {
        const url = `${this.ENDPOINT_API}/recent-in-service-withdrawals`;
        return this.http.get<DashboardWithdrawal[]>(url);
    }

    findRecentEndServiceDashboardWithdrawals(): Observable<DashboardWithdrawal[]> {
        const url = `${this.ENDPOINT_API}/recent-end-service-withdrawals`;
        return this.http.get<DashboardWithdrawal[]>(url);
    }

    // ============================================================================================
    // FD
    // ============================================================================================

    findFdTaskSummaryMetrics(): Observable<TaskSummaryMetric[]> {
        const url = `${this.ENDPOINT_API}/fd-task-summary-metrics`;
        return this.http.get<TaskSummaryMetric[]>(url);
    }

    findFdTaskMetrics(): Observable<TaskMetric[]> {
        const url = `${this.ENDPOINT_API}/fd-task-metrics`;
        return this.http.get<TaskMetric[]>(url);
    }

    findRecentDashboardPayments(): Observable<DashboardPayment[]> {
        const url = `${this.ENDPOINT_API}/recent-payments`;
        return this.http.get<DashboardPayment[]>(url);
    }

    // ============================================================================================
    // STATISTIC
    // ============================================================================================
    findMonthlyWithdrawalStatistic(): Observable<number[]> {
        const url = `${this.ENDPOINT_API}/monthly-withdrawal-statistic`;
        return this.http.get<number[]>(url);
    }

    findMonthlyContributionStatistic(): Observable<number[]> {
        const url = `${this.ENDPOINT_API}/monthly-contribution-statistic`;
        return this.http.get<number[]>(url);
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

    // ============================================================================================
    // NOTIFICATION
    // ============================================================================================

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
