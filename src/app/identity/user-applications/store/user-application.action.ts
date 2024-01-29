import {Action, createAction, props} from '@ngrx/store';
import {
    UserApplication,
    UserApplicationRecordSummary,
    UserApplicationRecordSummaryResult,
    UserApplicationResult,
    UserApplicationTaskSummary,
    UserApplicationTaskSummaryResult
} from '@app/shared/models/user-application.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';

export const FIND_ASSIGNED_USER_APPLICATIONS = '[UserApplication] Find Assigned UserApplications';
export const FIND_ASSIGNED_USER_APPLICATIONS_SUCCESS = '[UserApplication] Find Assigned UserApplications Success';
export const FIND_ASSIGNED_USER_APPLICATIONS_ERROR = '[UserApplication] Find Assigned UserApplications Error';
export const FIND_POOLED_USER_APPLICATIONS = '[UserApplication] Find Pooled UserApplications';
export const FIND_POOLED_USER_APPLICATIONS_SUCCESS = '[UserApplication] Find Pooled UserApplications Success';
export const FIND_POOLED_USER_APPLICATIONS_ERROR = '[UserApplication] Find Pooled UserApplications Error';

export const FIND_RECORD_USER_APPLICATIONS = '[UserApplication] Find Archived UserApplications';
export const FIND_RECORD_USER_APPLICATIONS_SUCCESS = '[UserApplication] Find Archived UserApplications Success';
export const FIND_RECORD_USER_APPLICATIONS_ERROR = '[UserApplication] Find Archived UserApplications Error';
export const FIND_ARCHIVED_USER_APPLICATIONS = '[UserApplication] Find Archived UserApplications';
export const FIND_ARCHIVED_USER_APPLICATIONS_SUCCESS = '[UserApplication] Find Archived UserApplications Success';
export const FIND_ARCHIVED_USER_APPLICATIONS_ERROR = '[UserApplication] Find Archived UserApplications Error';

export const COUNT_ASSIGNED_USER_APPLICATION = '[UserApplication] Count Assigned UserApplications';
export const COUNT_ASSIGNED_USER_APPLICATION_SUCCESS = '[UserApplication] Count Assigned UserApplications Success';
export const COUNT_ASSIGNED_USER_APPLICATION_ERROR = '[UserApplication] Count Assigned UserApplications Error';
export const COUNT_POOLED_USER_APPLICATION = '[UserApplication] Count Pooled UserApplications';
export const COUNT_POOLED_USER_APPLICATION_SUCCESS = '[UserApplication] Count Pooled UserApplications Success';
export const COUNT_POOLED_USER_APPLICATION_ERROR = '[UserApplication] Count Pooled UserApplications Error';

export const FIND_USER_APPLICATION_TASK_BY_TASK_ID = '[UserApplication] Find UserApplication Task By Task Id';
export const FIND_USER_APPLICATION_TASK_BY_TASK_ID_SUCCESS = '[UserApplication] Find UserApplication Task By Task Id Success';
export const FIND_USER_APPLICATION_TASK_BY_TASK_ID_ERROR = '[UserApplication] Find UserApplication Task By Task Id Error';
export const FIND_USER_APPLICATION_RECORD_BY_RECORD_ID = '[UserApplication] Find UserApplication Record By Record Id';
export const FIND_USER_APPLICATION_RECORD_BY_RECORD_ID_SUCCESS = '[UserApplication] Find UserApplication Record By Record Id Success';
export const FIND_USER_APPLICATION_RECORD_BY_RECORD_ID_ERROR = '[UserApplication] Find UserApplication Record By Record Id Error';
export const START_USER_APPLICATION_TASK = '[UserApplication] Start UserApplication Task';
export const START_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Start UserApplication Task Success';
export const START_USER_APPLICATION_TASK_ERROR = '[UserApplication] Start UserApplication Task Error';
export const CLAIM_USER_APPLICATION_TASK = '[UserApplication] Claim UserApplication Task';
export const CLAIM_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Claim UserApplication Task Success';
export const RELEASE_USER_APPLICATION_TASK = '[UserApplication] Release UserApplication Task';
export const RELEASE_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Release UserApplication Task Success';
export const COMPLETE_USER_APPLICATION_TASK = '[UserApplication] Complete UserApplication Task';
export const COMPLETE_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Complete UserApplication Task Success';
export const COMPLETE_USER_APPLICATION_TASK_ERROR = '[UserApplication] Complete UserApplication Task Error';
export const CANCEL_USER_APPLICATION_TASK = '[UserApplication] Cancel UserApplication Task';
export const CANCEL_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Cancel UserApplication Task Success';
export const CANCEL_USER_APPLICATION_TASK_ERROR = '[UserApplication] Cancel UserApplication Task Error';
export const REMOVE_USER_APPLICATION_TASK = '[UserApplication] Remove UserApplication Task';
export const REMOVE_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Remove UserApplication Task Success';
export const REMOVE_USER_APPLICATION_TASK_ERROR = '[UserApplication] Remove UserApplication Task Error';

export const FIND_PAGED_USER_APPLICATIONS = '[UserApplication] Find Paged UserApplications';
export const FIND_PAGED_USER_APPLICATIONS_SUCCESS = '[UserApplication] Find Paged UserApplications Success';
export const FIND_PAGED_USER_APPLICATIONS_ERROR = '[UserApplication] Find Paged UserApplications Error';
export const FIND_USER_APPLICATION_BY_REFERENCE_NO = '[UserApplication] Find Assigned UserApplication By Reference No';
export const FIND_USER_APPLICATION_BY_REFERENCE_NO_SUCCESS = '[UserApplication] Find Assigned UserApplication By Reference No Success';
export const FIND_USER_APPLICATION_BY_REFERENCE_NO_ERROR = '[UserApplication] Find Assigned UserApplication By Reference No Error';
export const UPDATE_USER_APPLICATION = '[UserApplication] Update UserApplication';
export const UPDATE_USER_APPLICATION_SUCCESS = '[UserApplication] Update UserApplication Success';
export const UPDATE_USER_APPLICATION_ERROR = '[UserApplication] Update UserApplication Error';

export const QUERY_USER_APPLICATION_TASK = '[UserApplication] Query UserApplication task';
export const QUERY_USER_APPLICATION_TASK_SUCCESS = '[UserApplication] Query UserApplication task success';
export const QUERY_USER_APPLICATION_TASK_ERROR = '[UserApplication] Query UserApplication task error';
export const NEW_USER_APPLICATION_TASK = '[UserApplication] New UserApplication';
export const RELOAD_USER_APPLICATION_PAGE = '[UserApplication] Reload UserApplication page';
export const LOAD_USER_APPLICATION = '[UserApplication] Load UserApplication';
export const RESET_USER_APPLICATION = '[UserApplication] Reset UserApplication';

export const findUserApplicationByReferenceNoAction = createAction(
    FIND_USER_APPLICATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findUserApplicationByReferenceNoSuccessAction = createAction(
    FIND_USER_APPLICATION_BY_REFERENCE_NO_SUCCESS,
    props<UserApplication>());

export const findUserApplicationByReferenceNoErrorAction = createAction(
    FIND_USER_APPLICATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordUserApplicationsAction = createAction(
    FIND_RECORD_USER_APPLICATIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordUserApplicationsSuccessAction = createAction(
    FIND_RECORD_USER_APPLICATIONS_SUCCESS,
    props<UserApplicationRecordSummaryResult>());

export const findRecordUserApplicationsErrorAction = createAction(
    FIND_RECORD_USER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findAssignedUserApplicationsAction = createAction(
    FIND_ASSIGNED_USER_APPLICATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedUserApplicationsSuccessAction = createAction(
    FIND_ASSIGNED_USER_APPLICATIONS_SUCCESS,
    props<UserApplicationTaskSummaryResult>());

export const findAssignedUserApplicationsErrorAction = createAction(
    FIND_ASSIGNED_USER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findPooledUserApplicationsAction = createAction(
    FIND_POOLED_USER_APPLICATIONS,
    props<{ filter: string, page: number }>());

export const findPooledUserApplicationsSuccessAction = createAction(
    FIND_POOLED_USER_APPLICATIONS_SUCCESS,
    props<UserApplicationTaskSummaryResult>());

export const findPooledUserApplicationsErrorAction = createAction(
    FIND_POOLED_USER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedUserApplicationsAction = createAction(
    FIND_ARCHIVED_USER_APPLICATIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedUserApplicationsSuccessAction = createAction(
    FIND_ARCHIVED_USER_APPLICATIONS_SUCCESS,
    props<UserApplicationRecordSummaryResult>());

export const findArchivedUserApplicationsErrorAction = createAction(
    FIND_ARCHIVED_USER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const countAssignedUserApplicationAction = createAction(
    COUNT_ASSIGNED_USER_APPLICATION);

export const countAssignedUserApplicationSuccessAction = createAction(
    COUNT_ASSIGNED_USER_APPLICATION_SUCCESS,
    props<{ count: number }>());

export const countAssignedUserApplicationErrorAction = createAction(
    COUNT_ASSIGNED_USER_APPLICATION_ERROR,
    props<ApplicationError>());

export const countPooledUserApplicationAction = createAction(
    COUNT_POOLED_USER_APPLICATION);

export const countPooledUserApplicationSuccessAction = createAction(
    COUNT_POOLED_USER_APPLICATION_SUCCESS,
    props<{ count: number }>());

export const countPooledUserApplicationErrorAction = createAction(
    COUNT_POOLED_USER_APPLICATION_ERROR,
    props<ApplicationError>());

export const findPagedUserApplicationsAction = createAction(
    FIND_PAGED_USER_APPLICATIONS,
    props<{ filter: string, page: number }>());

export const findPagedUserApplicationsSuccessAction = createAction(
    FIND_PAGED_USER_APPLICATIONS_SUCCESS,
    props<UserApplicationResult>());

export const findPagedUserApplicationsErrorAction = createAction(
    FIND_PAGED_USER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findUserApplicationTaskByTaskIdAction = createAction(
    FIND_USER_APPLICATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findUserApplicationTaskByTaskIdSuccessAction = createAction(
    FIND_USER_APPLICATION_TASK_BY_TASK_ID_SUCCESS,
    props<UserApplicationTaskSummary>());

export const findUserApplicationTaskByTaskIdErrorAction = createAction(
    FIND_USER_APPLICATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findUserApplicationRecordByRecordIdAction = createAction(
    FIND_USER_APPLICATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findUserApplicationRecordByRecordIdSuccessAction = createAction(
    FIND_USER_APPLICATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<UserApplicationRecordSummary>());

export const findUserApplicationRecordByRecordIdErrorAction = createAction(
    FIND_USER_APPLICATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimUserApplicationTaskAction = createAction(
    CLAIM_USER_APPLICATION_TASK,
    props<{ taskIds: string[] }>());

export const claimUserApplicationTaskSuccessAction = createAction(
    CLAIM_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseUserApplicationTaskAction = createAction(
    RELEASE_USER_APPLICATION_TASK,
    props<{ taskId: string }>());

export const releaseUserApplicationTaskSuccessAction = createAction(
    RELEASE_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeUserApplicationTaskAction = createAction(
    COMPLETE_USER_APPLICATION_TASK,
    props<{ taskId: string }>());

export const completeUserApplicationTaskSuccessAction = createAction(
    COMPLETE_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelUserApplicationTaskAction = createAction(
    CANCEL_USER_APPLICATION_TASK,
    props<UserApplicationTaskSummary>());

export const cancelUserApplicationTaskSuccessAction = createAction(
    CANCEL_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelUserApplicationTaskErrorAction = createAction(
    CANCEL_USER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const startUserApplicationTaskAction = createAction(
    START_USER_APPLICATION_TASK,
    props<UserApplication>());

export const startUserApplicationTaskSuccessAction = createAction(
    START_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startUserApplicationTaskErrorAction = createAction(
    START_USER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const updateUserApplicationAction = createAction(
    UPDATE_USER_APPLICATION,
    props<UserApplication>());

export const updateUserApplicationSuccessAction = createAction(
    UPDATE_USER_APPLICATION_SUCCESS,
    props<UserApplication>());

export const updateUserApplicationErrorAction = createAction(
    UPDATE_USER_APPLICATION_ERROR,
    props<ApplicationError>());

export const removeUserApplicationTaskAction = createAction(
    REMOVE_USER_APPLICATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeUserApplicationTaskSuccessAction = createAction(
    REMOVE_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeUserApplicationTaskErrorAction = createAction(
    REMOVE_USER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const queryUserApplicationTaskAction = createAction(
    QUERY_USER_APPLICATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryUserApplicationTaskSuccessAction = createAction(
    QUERY_USER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryUserApplicationTaskErrorAction = createAction(
    QUERY_USER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const newUserApplicationTaskAction = createAction(
    NEW_USER_APPLICATION_TASK);

export const reloadUserApplicationPageAction = createAction(
    RELOAD_USER_APPLICATION_PAGE);

export const loadUserApplicationAction = createAction(
    LOAD_USER_APPLICATION,
    props<UserApplication>());

export const resetUserApplicationAction = createAction(
    RESET_USER_APPLICATION);

