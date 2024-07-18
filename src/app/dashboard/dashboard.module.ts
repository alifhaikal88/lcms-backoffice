import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {FEATURE_NAME, reducers} from '@app/dashboard/dashboard.state';
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardRoutingModule} from "@app/dashboard/dashboard.route";
import {CommonModule} from "@app/common/common.module";
import {DashboardViewPage} from "@app/dashboard/pages/dashboard-view.page";
import {DummyService} from "@app/services/dummy.service";
import {MsdDashboardDefaultPage} from "@app/dashboard/pages/msd-dashboard-default.page";
import {MsdDashboardUnit1Page} from "@app/dashboard/pages/msd-dashboard-unit1.page";
import {MsdDashboardUnit2Page} from "@app/dashboard/pages/msd-dashboard-unit2.page";
import {MsdDashboardUnit3Page} from "@app/dashboard/pages/msd-dashboard-unit3.page";
import {DashboardPageLookup} from "@app/dashboard/dashboard-pages/components/dashboard-page.lookup";
import {DashboardPageAutocomplete} from "@app/dashboard/dashboard-pages/components/dashboard-page.autocomplete";
import {DashboardPageListPage} from "@app/dashboard/dashboard-pages/pages/dashboard-page-list.page";
import {DashboardPageEffects} from "@app/dashboard/dashboard-pages/store/dashboard-page.effect";
import {DashboardPageEditorDialog} from "@app/dashboard/dashboard-pages/components/dashboard-page-editor.dialog";
import {DashboardPageSelect} from "@app/dashboard/dashboard-pages/components/dashboard-page.select";
import {FdDashboardDefaultPage} from "@app/dashboard/pages/fd-dashboard-default.page";
import {ItmdDashboardDefaultPage} from "@app/dashboard/pages/itmd-dashboard-default.page";
import {FrontdeskDashboardPage} from "@app/dashboard/pages/frontdesk-dashboard.page";
import {
    ApplicationNotificationEffects
} from "@app/dashboard/application-notifications/store/application-notification.effect";
import {
    ApplicationNotificationListPage
} from "@app/dashboard/application-notifications/pages/application-notification-list.page";
import {MyUserProfilePage} from "@app/dashboard/users/pages/my-user-profile.page.";
import {SupersetMsdDashboardPage} from "@app/dashboard/pages/superset-msd-dashboard.page";
import {SupersetService} from "@app/services/superset.service";
import {ClockCard} from "@app/dashboard/components/clock.card";
import {TodayPaymentBudgetCard} from "@app/dashboard/components/today-payment-budget.card";
import {RecentPaymentBudgetCard} from "@app/dashboard/components/recent-payment-budget.card";
import {RecentWithdrawalCard} from "@app/dashboard/components/recent-withdrawal-task.card";
import {ContributionVsWithdrawalBarchartCard} from "@app/dashboard/components/contribution-vs-withdrawal-barchart.card";
import {TaskSummaryMetricCard} from "@app/dashboard/components/task-summary-metric.card";
import {NumberMetricCard} from "@app/dashboard/components/number-metric.card";
import {TodayPaymentBudgetProgressBarCard} from "@app/dashboard/components/today-payment-budget-progress-bar.card";
import {RecentInServiceWithdrawalCard} from "@app/dashboard/components/recent-in-service-withdrawal-task.card";
import {RecentOutServiceWithdrawalCard} from "@app/dashboard/components/recent-out-service-withdrawal-task.card";
import {MsdDashboardAlt1Page} from "@app/dashboard/pages/msd-dashboard-alt1.page";
import {ContributorMetricCard} from "@app/dashboard/components/contributor-metric.card";
import {TaskLeaderboardMetricCard} from "@app/dashboard/components/task-leaderboard-metric-card.component";
import {QueueLeaderboardMetricCard} from "@app/dashboard/components/queue-leaderboard-metric.card";
import {ContributionVsWithdrawalPiechartCard} from "@app/dashboard/components/contribution-vs-withdrawal-piechart.card";
import {WithdrawalTypeBarchartCard} from "@app/dashboard/components/withdrawal-type-barchart.card";
import {TranslateModule} from "@ngx-translate/core";
import {DormantLeaderboardMetricCard} from "@app/dashboard/components/dormant-leaderboard-metric-card.component";
import {CompulsoryVsVoluntaryBarchartCard} from "@app/dashboard/components/compulsory-vs-voluntary-barchart.card";
import {ContributorTrendMetricCard} from "@app/dashboard/components/contributor-trend-metric.card";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        DashboardRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            DashboardPageEffects,
            ApplicationNotificationEffects,
        ]),
        TranslateModule,
    ],
    declarations: [
        // components
        ClockCard,
        TodayPaymentBudgetCard,
        TodayPaymentBudgetProgressBarCard,
        RecentPaymentBudgetCard,
        RecentWithdrawalCard,
        RecentInServiceWithdrawalCard,
        RecentOutServiceWithdrawalCard,
        ContributionVsWithdrawalBarchartCard,
        ContributionVsWithdrawalPiechartCard,
        CompulsoryVsVoluntaryBarchartCard,
        WithdrawalTypeBarchartCard,
        TaskSummaryMetricCard,
        TaskLeaderboardMetricCard,
        QueueLeaderboardMetricCard,
        DormantLeaderboardMetricCard,
        NumberMetricCard,
        ContributorMetricCard,
        ContributorTrendMetricCard,
        // pages
        MyUserProfilePage,
        ApplicationNotificationListPage,
        DashboardPageLookup,
        DashboardPageAutocomplete,
        DashboardPageSelect,
        DashboardPageEditorDialog,
        DashboardPageListPage,
        DashboardViewPage,
        MsdDashboardDefaultPage,
        MsdDashboardUnit1Page,
        MsdDashboardUnit2Page,
        MsdDashboardUnit3Page,
        MsdDashboardAlt1Page,
        FdDashboardDefaultPage,
        ItmdDashboardDefaultPage,
        FrontdeskDashboardPage,
        SupersetMsdDashboardPage,

    ],
    exports: [],
    providers: [
        DashboardService,
        SupersetService,
        DummyService,
    ]
})
export class DashboardModule {
    constructor() {
    }
}
