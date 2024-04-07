import {
    initDashboardPage,
    initDashboardPageResult,
    initDashboardPages,
    DashboardPage,
    DashboardPageResult
} from '@app/shared/models/dashboard-page.model';

export interface DashboardPageState {
    dashboardPageResult: DashboardPageResult;
    dashboardPageChoices: DashboardPage[];
    dashboardPage: DashboardPage;
}


export const initState: DashboardPageState = {
    dashboardPage: initDashboardPage,
    dashboardPageChoices: initDashboardPages,
    dashboardPageResult: initDashboardPageResult,
};
