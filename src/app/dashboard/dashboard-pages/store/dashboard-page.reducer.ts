import {Action, createReducer, on} from '@ngrx/store';
import {DashboardPageState, initState} from "@app/dashboard/dashboard-pages/store/dashboard-page.state";
import {
    findDashboardPageByCodeSuccessAction,
    findPagedDashboardPagesSuccessAction,
    lookupDashboardPagesSuccessAction
} from "@app/dashboard/dashboard-pages/store/dashboard-page.action";


const reducer = createReducer(
    initState,
    on(findPagedDashboardPagesSuccessAction, (state, result) => {
        return {...state, dashboardPageResult: result};
    }),
    on(findDashboardPageByCodeSuccessAction, (state, dashboardPage) => {
        return {...state, dashboardPage: dashboardPage};
    }),
    on(lookupDashboardPagesSuccessAction, (state, {choices}) => {
        return {...state, dashboardPageChoices: choices};
    }),
);

export function dashboardPageReducer(state: DashboardPageState | undefined, action: Action) {
    return reducer(state, action);
}
