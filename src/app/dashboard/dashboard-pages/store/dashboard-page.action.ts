import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DashboardPage, DashboardPageResult} from '@app/shared/models/dashboard-page.model';

export const FIND_PAGED_DASHBOARD_PAGES = '[DashboardPage] Find Paged Dashboard Pages';
export const FIND_PAGED_DASHBOARD_PAGES_SUCCESS = '[DashboardPage] Find Paged Dashboard Pages Success';
export const FIND_PAGED_DASHBOARD_PAGES_ERROR = '[DashboardPage] Find Paged Dashboard Pages Error';
export const LOOKUP_DASHBOARD_PAGES = '[DashboardPage] Lookup Dashboard Pages';
export const LOOKUP_DASHBOARD_PAGES_SUCCESS = '[DashboardPage] Lookup Dashboard Pages Success';
export const LOOKUP_DASHBOARD_PAGES_ERROR = '[DashboardPage] Lookup Dashboard Pages Error';
export const FIND_DASHBOARD_PAGE_BY_CODE = '[DashboardPage] Find Dashboard Page By Code';
export const FIND_DASHBOARD_PAGE_BY_CODE_SUCCESS = '[DashboardPage] Find Dashboard Page By Code Success';
export const FIND_DASHBOARD_PAGE_BY_CODE_ERROR = '[DashboardPage] Find Dashboard Page By Code Error';
export const SAVE_DASHBOARD_PAGE = '[DashboardPage] Save Dashboard Page';
export const SAVE_DASHBOARD_PAGE_SUCCESS = '[DashboardPage] Save Dashboard Page Success';
export const SAVE_DASHBOARD_PAGE_ERROR = '[DashboardPage] Save Dashboard Page Error';
export const UPDATE_DASHBOARD_PAGE = '[DashboardPage] Update Dashboard Page';
export const UPDATE_DASHBOARD_PAGE_SUCCESS = '[DashboardPage] Update Dashboard Page Success';
export const UPDATE_DASHBOARD_PAGE_ERROR = '[DashboardPage] Update Dashboard Page Error';
export const REMOVE_DASHBOARD_PAGE = '[DashboardPage] Remove Dashboard Page';
export const REMOVE_DASHBOARD_PAGE_SUCCESS = '[DashboardPage] Remove Dashboard Page Success';
export const REMOVE_DASHBOARD_PAGE_ERROR = '[DashboardPage] Remove Dashboard Page Error';


export const findPagedDashboardPagesAction = createAction(
    FIND_PAGED_DASHBOARD_PAGES,
    props<{ filter: string, page: number }>());

export const findPagedDashboardPagesSuccessAction = createAction(
    FIND_PAGED_DASHBOARD_PAGES_SUCCESS,
    props<DashboardPageResult>());

export const findPagedDashboardPagesErrorAction = createAction(
    FIND_PAGED_DASHBOARD_PAGES_ERROR,
    props<ApplicationError>());


export const lookupDashboardPagesAction = createAction(
    LOOKUP_DASHBOARD_PAGES,
    props<{ filter: string }>());

export const lookupDashboardPagesSuccessAction = createAction(
    LOOKUP_DASHBOARD_PAGES_SUCCESS,
    props<{ choices: DashboardPage[] }>());

export const lookupDashboardPagesErrorAction = createAction(
    LOOKUP_DASHBOARD_PAGES_ERROR,
    props<ApplicationError>());

export const findDashboardPageByCodeAction = createAction(
    FIND_DASHBOARD_PAGE_BY_CODE,
    props<{ code: string }>());

export const findDashboardPageByCodeSuccessAction = createAction(
    FIND_DASHBOARD_PAGE_BY_CODE_SUCCESS,
    props<DashboardPage>());

export const findDashboardPageByCodeErrorAction = createAction(
    FIND_DASHBOARD_PAGE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveDashboardPageAction = createAction(
    SAVE_DASHBOARD_PAGE,
    props<DashboardPage>());

export const saveDashboardPageSuccessAction = createAction(
    SAVE_DASHBOARD_PAGE_SUCCESS,
    props<ApplicationSuccess>());

export const saveDashboardPageErrorAction = createAction(
    SAVE_DASHBOARD_PAGE_ERROR,
    props<ApplicationError>());

export const updateDashboardPageAction = createAction(
    UPDATE_DASHBOARD_PAGE,
    props<DashboardPage>());

export const updateDashboardPageSuccessAction = createAction(
    UPDATE_DASHBOARD_PAGE_SUCCESS,
    props<ApplicationSuccess>());

export const updateDashboardPageErrorAction = createAction(
    UPDATE_DASHBOARD_PAGE_ERROR,
    props<ApplicationError>());

export const removeDashboardPageAction = createAction(
    REMOVE_DASHBOARD_PAGE,
    props<DashboardPage>());

export const removeDashboardPageSuccessAction = createAction(
    REMOVE_DASHBOARD_PAGE_SUCCESS,
    props<ApplicationSuccess>());

export const removeDashboardPageErrorAction = createAction(
    REMOVE_DASHBOARD_PAGE_ERROR,
    props<ApplicationError>());

