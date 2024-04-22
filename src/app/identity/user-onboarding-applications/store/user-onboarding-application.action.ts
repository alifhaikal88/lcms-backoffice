import {createAction, props} from '@ngrx/store';
import {
    UserOnboardingApplication,
    UserOnboardingApplicationRecordSummary,
    UserOnboardingApplicationRecordSummaryResult,
    UserOnboardingApplicationResult,
    UserOnboardingApplicationTaskSummary,
    UserOnboardingApplicationTaskSummaryResult
} from '@app/shared/models/user-onboarding-application.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {TaskCount} from "@app/shared/models/task-count.model";
import {UserOnboardingApplicationTaskStarter} from "@app/shared/models/user-onboarding-application-task-starter.model";

export const FIND_ASSIGNED_USER_ONBOARDING_APPLICATIONS = '[UserOnboardingApplication] Find Assigned UserOnboardingApplications';
export const FIND_ASSIGNED_USER_ONBOARDING_APPLICATIONS_SUCCESS = '[UserOnboardingApplication] Find Assigned UserOnboardingApplications Success';
export const FIND_ASSIGNED_USER_ONBOARDING_APPLICATIONS_ERROR = '[UserOnboardingApplication] Find Assigned UserOnboardingApplications Error';
export const FIND_POOLED_USER_ONBOARDING_APPLICATIONS = '[UserOnboardingApplication] Find Pooled UserOnboardingApplications';
export const FIND_POOLED_USER_ONBOARDING_APPLICATIONS_SUCCESS = '[UserOnboardingApplication] Find Pooled UserOnboardingApplications Success';
export const FIND_POOLED_USER_ONBOARDING_APPLICATIONS_ERROR = '[UserOnboardingApplication] Find Pooled UserOnboardingApplications Error';
export const FIND_ARCHIVED_USER_ONBOARDING_APPLICATIONS = '[UserOnboardingApplication] Find Archived UserOnboardingApplications';
export const FIND_ARCHIVED_USER_ONBOARDING_APPLICATIONS_SUCCESS = '[UserOnboardingApplication] Find Archived UserOnboardingApplications Success';
export const FIND_ARCHIVED_USER_ONBOARDING_APPLICATIONS_ERROR = '[UserOnboardingApplication] Find Archived UserOnboardingApplications Error';
export const COUNT_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Count  UserOnboardingApplications Task';
export const COUNT_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Count  UserOnboardingApplications task Success';
export const COUNT_USER_ONBOARDING_APPLICATION_TASK_ERROR = '[UserOnboardingApplication] Count  UserOnboardingApplications task Error';

export const FIND_USER_ONBOARDING_APPLICATION_TASK_BY_TASK_ID = '[UserOnboardingApplication] Find UserOnboardingApplication Task By Task Id';
export const FIND_USER_ONBOARDING_APPLICATION_TASK_BY_TASK_ID_SUCCESS = '[UserOnboardingApplication] Find UserOnboardingApplication Task By Task Id Success';
export const FIND_USER_ONBOARDING_APPLICATION_TASK_BY_TASK_ID_ERROR = '[UserOnboardingApplication] Find UserOnboardingApplication Task By Task Id Error';
export const FIND_USER_ONBOARDING_APPLICATION_RECORD_BY_RECORD_ID = '[UserOnboardingApplication] Find UserOnboardingApplication Record By Record Id';
export const FIND_USER_ONBOARDING_APPLICATION_RECORD_BY_RECORD_ID_SUCCESS = '[UserOnboardingApplication] Find UserOnboardingApplication Record By Record Id Success';
export const FIND_USER_ONBOARDING_APPLICATION_RECORD_BY_RECORD_ID_ERROR = '[UserOnboardingApplication] Find UserOnboardingApplication Record By Record Id Error';
export const START_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Start UserOnboardingApplication Task';
export const START_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Start UserOnboardingApplication Task Success';
export const START_USER_ONBOARDING_APPLICATION_TASK_ERROR = '[UserOnboardingApplication] Start UserOnboardingApplication Task Error';
export const CLAIM_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Claim UserOnboardingApplication Task';
export const CLAIM_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Claim UserOnboardingApplication Task Success';
export const RELEASE_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Release UserOnboardingApplication Task';
export const RELEASE_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Release UserOnboardingApplication Task Success';
export const COMPLETE_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Complete UserOnboardingApplication Task';
export const COMPLETE_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Complete UserOnboardingApplication Task Success';
export const COMPLETE_USER_ONBOARDING_APPLICATION_TASK_ERROR = '[UserOnboardingApplication] Complete UserOnboardingApplication Task Error';
export const CANCEL_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Cancel UserOnboardingApplication Task';
export const CANCEL_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Cancel UserOnboardingApplication Task Success';
export const CANCEL_USER_ONBOARDING_APPLICATION_TASK_ERROR = '[UserOnboardingApplication] Cancel UserOnboardingApplication Task Error';
export const REMOVE_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Remove UserOnboardingApplication Task';
export const REMOVE_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Remove UserOnboardingApplication Task Success';
export const REMOVE_USER_ONBOARDING_APPLICATION_TASK_ERROR = '[UserOnboardingApplication] Remove UserOnboardingApplication Task Error';

export const FIND_PAGED_USER_ONBOARDING_APPLICATIONS = '[UserOnboardingApplication] Find Paged UserOnboardingApplications';
export const FIND_PAGED_USER_ONBOARDING_APPLICATIONS_SUCCESS = '[UserOnboardingApplication] Find Paged UserOnboardingApplications Success';
export const FIND_PAGED_USER_ONBOARDING_APPLICATIONS_ERROR = '[UserOnboardingApplication] Find Paged UserOnboardingApplications Error';
export const FIND_USER_ONBOARDING_APPLICATION_BY_REFERENCE_NO = '[UserOnboardingApplication] Find Assigned UserOnboardingApplication By Reference No';
export const FIND_USER_ONBOARDING_APPLICATION_BY_REFERENCE_NO_SUCCESS = '[UserOnboardingApplication] Find Assigned UserOnboardingApplication By Reference No Success';
export const FIND_USER_ONBOARDING_APPLICATION_BY_REFERENCE_NO_ERROR = '[UserOnboardingApplication] Find Assigned UserOnboardingApplication By Reference No Error';
export const UPDATE_USER_ONBOARDING_APPLICATION = '[UserOnboardingApplication] Update UserOnboardingApplication';
export const UPDATE_USER_ONBOARDING_APPLICATION_SUCCESS = '[UserOnboardingApplication] Update UserOnboardingApplication Success';
export const UPDATE_USER_ONBOARDING_APPLICATION_ERROR = '[UserOnboardingApplication] Update UserOnboardingApplication Error';

export const QUERY_USER_ONBOARDING_APPLICATION_TASK = '[UserOnboardingApplication] Query UserOnboardingApplication task';
export const QUERY_USER_ONBOARDING_APPLICATION_TASK_SUCCESS = '[UserOnboardingApplication] Query UserOnboardingApplication task success';
export const QUERY_USER_ONBOARDING_APPLICATION_TASK_ERROR = '[UserOnboardingApplication] Query UserOnboardingApplication task error';
export const LOAD_USER_ONBOARDING_APPLICATION = '[UserOnboardingApplication] Load UserOnboardingApplication';
export const RESET_USER_ONBOARDING_APPLICATION = '[UserOnboardingApplication] Reset UserOnboardingApplication';


// navigation
export const NAVIGATE_TO_ASSIGNED_INBOX = '[UserOnboardingApplication] Navigate to Assigned Inbox';
export const NAVIGATE_TO_POOLED_INBOX = '[UserOnboardingApplication] Navigate to Pooled Inbox';

export const findUserOnboardingApplicationByReferenceNoAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findUserOnboardingApplicationByReferenceNoSuccessAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_BY_REFERENCE_NO_SUCCESS,
    props<UserOnboardingApplication>());

export const findUserOnboardingApplicationByReferenceNoErrorAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedUserOnboardingApplicationsAction = createAction(
    FIND_ASSIGNED_USER_ONBOARDING_APPLICATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedUserOnboardingApplicationsSuccessAction = createAction(
    FIND_ASSIGNED_USER_ONBOARDING_APPLICATIONS_SUCCESS,
    props<UserOnboardingApplicationTaskSummaryResult>());

export const findAssignedUserOnboardingApplicationsErrorAction = createAction(
    FIND_ASSIGNED_USER_ONBOARDING_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findPooledUserOnboardingApplicationsAction = createAction(
    FIND_POOLED_USER_ONBOARDING_APPLICATIONS,
    props<{ filter: string, page: number }>());

export const findPooledUserOnboardingApplicationsSuccessAction = createAction(
    FIND_POOLED_USER_ONBOARDING_APPLICATIONS_SUCCESS,
    props<UserOnboardingApplicationTaskSummaryResult>());

export const findPooledUserOnboardingApplicationsErrorAction = createAction(
    FIND_POOLED_USER_ONBOARDING_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedUserOnboardingApplicationsAction = createAction(
    FIND_ARCHIVED_USER_ONBOARDING_APPLICATIONS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, page: number }>());

export const findArchivedUserOnboardingApplicationsSuccessAction = createAction(
    FIND_ARCHIVED_USER_ONBOARDING_APPLICATIONS_SUCCESS,
    props<UserOnboardingApplicationRecordSummaryResult>());

export const findArchivedUserOnboardingApplicationsErrorAction = createAction(
    FIND_ARCHIVED_USER_ONBOARDING_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const countUserOnboardingApplicationTaskAction = createAction(
    COUNT_USER_ONBOARDING_APPLICATION_TASK);

export const countUserOnboardingApplicationTaskSuccessAction = createAction(
    COUNT_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<TaskCount>());

export const countUserOnboardingApplicationTaskErrorAction = createAction(
    COUNT_USER_ONBOARDING_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const findPagedUserOnboardingApplicationsAction = createAction(
    FIND_PAGED_USER_ONBOARDING_APPLICATIONS,
    props<{ filter: string, page: number }>());

export const findPagedUserOnboardingApplicationsSuccessAction = createAction(
    FIND_PAGED_USER_ONBOARDING_APPLICATIONS_SUCCESS,
    props<UserOnboardingApplicationResult>());

export const findPagedUserOnboardingApplicationsErrorAction = createAction(
    FIND_PAGED_USER_ONBOARDING_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findUserOnboardingApplicationTaskByTaskIdAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findUserOnboardingApplicationTaskByTaskIdSuccessAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_TASK_BY_TASK_ID_SUCCESS,
    props<UserOnboardingApplicationTaskSummary>());

export const findUserOnboardingApplicationTaskByTaskIdErrorAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findUserOnboardingApplicationRecordByRecordIdAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findUserOnboardingApplicationRecordByRecordIdSuccessAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<UserOnboardingApplicationRecordSummary>());

export const findUserOnboardingApplicationRecordByRecordIdErrorAction = createAction(
    FIND_USER_ONBOARDING_APPLICATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimUserOnboardingApplicationTaskAction = createAction(
    CLAIM_USER_ONBOARDING_APPLICATION_TASK,
    props<{ taskIds: string[] }>());

export const claimUserOnboardingApplicationTaskSuccessAction = createAction(
    CLAIM_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseUserOnboardingApplicationTaskAction = createAction(
    RELEASE_USER_ONBOARDING_APPLICATION_TASK,
    props<{ taskId: string }>());

export const releaseUserOnboardingApplicationTaskSuccessAction = createAction(
    RELEASE_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeUserOnboardingApplicationTaskAction = createAction(
    COMPLETE_USER_ONBOARDING_APPLICATION_TASK,
    props<{ taskId: string }>());

export const completeUserOnboardingApplicationTaskSuccessAction = createAction(
    COMPLETE_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelUserOnboardingApplicationTaskAction = createAction(
    CANCEL_USER_ONBOARDING_APPLICATION_TASK,
    props<UserOnboardingApplicationTaskSummary>());

export const cancelUserOnboardingApplicationTaskSuccessAction = createAction(
    CANCEL_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelUserOnboardingApplicationTaskErrorAction = createAction(
    CANCEL_USER_ONBOARDING_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const startUserOnboardingApplicationTaskAction = createAction(
    START_USER_ONBOARDING_APPLICATION_TASK,
    props<UserOnboardingApplicationTaskStarter>());

export const startUserOnboardingApplicationTaskSuccessAction = createAction(
    START_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startUserOnboardingApplicationTaskErrorAction = createAction(
    START_USER_ONBOARDING_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const updateUserOnboardingApplicationAction = createAction(
    UPDATE_USER_ONBOARDING_APPLICATION,
    props<UserOnboardingApplication>());

export const updateUserOnboardingApplicationSuccessAction = createAction(
    UPDATE_USER_ONBOARDING_APPLICATION_SUCCESS,
    props<UserOnboardingApplication>());

export const updateUserOnboardingApplicationErrorAction = createAction(
    UPDATE_USER_ONBOARDING_APPLICATION_ERROR,
    props<ApplicationError>());

export const removeUserOnboardingApplicationTaskAction = createAction(
    REMOVE_USER_ONBOARDING_APPLICATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeUserOnboardingApplicationTaskSuccessAction = createAction(
    REMOVE_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeUserOnboardingApplicationTaskErrorAction = createAction(
    REMOVE_USER_ONBOARDING_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const queryUserOnboardingApplicationTaskAction = createAction(
    QUERY_USER_ONBOARDING_APPLICATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryUserOnboardingApplicationTaskSuccessAction = createAction(
    QUERY_USER_ONBOARDING_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryUserOnboardingApplicationTaskErrorAction = createAction(
    QUERY_USER_ONBOARDING_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const loadUserOnboardingApplicationAction = createAction(
    LOAD_USER_ONBOARDING_APPLICATION,
    props<UserOnboardingApplication>());

export const resetUserOnboardingApplicationAction = createAction(
    RESET_USER_ONBOARDING_APPLICATION);


// navigation
export const navigateToAssignedInboxAction = createAction(
    NAVIGATE_TO_ASSIGNED_INBOX);
export const navigateToPooledInboxAction = createAction(
    NAVIGATE_TO_POOLED_INBOX);
