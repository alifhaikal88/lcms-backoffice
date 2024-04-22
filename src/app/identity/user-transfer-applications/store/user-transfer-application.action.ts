import {createAction, props} from '@ngrx/store';
import {
    UserTransferApplication,
    UserTransferApplicationRecordSummary,
    UserTransferApplicationRecordSummaryResult,
    UserTransferApplicationResult,
    UserTransferApplicationTaskSummary,
    UserTransferApplicationTaskSummaryResult
} from '@app/shared/models/user-transfer-application.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {TaskCount} from "@app/shared/models/task-count.model";
import {UserTransferApplicationTaskStarter} from "@app/shared/models/user-transfer-application-task-starter.model";

export const FIND_ASSIGNED_USER_TRANSFER_APPLICATIONS = '[UserTransferApplication] Find Assigned UserTransferApplications';
export const FIND_ASSIGNED_USER_TRANSFER_APPLICATIONS_SUCCESS = '[UserTransferApplication] Find Assigned UserTransferApplications Success';
export const FIND_ASSIGNED_USER_TRANSFER_APPLICATIONS_ERROR = '[UserTransferApplication] Find Assigned UserTransferApplications Error';
export const FIND_POOLED_USER_TRANSFER_APPLICATIONS = '[UserTransferApplication] Find Pooled UserTransferApplications';
export const FIND_POOLED_USER_TRANSFER_APPLICATIONS_SUCCESS = '[UserTransferApplication] Find Pooled UserTransferApplications Success';
export const FIND_POOLED_USER_TRANSFER_APPLICATIONS_ERROR = '[UserTransferApplication] Find Pooled UserTransferApplications Error';
export const FIND_ARCHIVED_USER_TRANSFER_APPLICATIONS = '[UserTransferApplication] Find Archived UserTransferApplications';
export const FIND_ARCHIVED_USER_TRANSFER_APPLICATIONS_SUCCESS = '[UserTransferApplication] Find Archived UserTransferApplications Success';
export const FIND_ARCHIVED_USER_TRANSFER_APPLICATIONS_ERROR = '[UserTransferApplication] Find Archived UserTransferApplications Error';
export const COUNT_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Count  UserTransferApplications Task';
export const COUNT_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Count  UserTransferApplications task Success';
export const COUNT_USER_TRANSFER_APPLICATION_TASK_ERROR = '[UserTransferApplication] Count  UserTransferApplications task Error';

export const FIND_USER_TRANSFER_APPLICATION_TASK_BY_TASK_ID = '[UserTransferApplication] Find UserTransferApplication Task By Task Id';
export const FIND_USER_TRANSFER_APPLICATION_TASK_BY_TASK_ID_SUCCESS = '[UserTransferApplication] Find UserTransferApplication Task By Task Id Success';
export const FIND_USER_TRANSFER_APPLICATION_TASK_BY_TASK_ID_ERROR = '[UserTransferApplication] Find UserTransferApplication Task By Task Id Error';
export const FIND_USER_TRANSFER_APPLICATION_RECORD_BY_RECORD_ID = '[UserTransferApplication] Find UserTransferApplication Record By Record Id';
export const FIND_USER_TRANSFER_APPLICATION_RECORD_BY_RECORD_ID_SUCCESS = '[UserTransferApplication] Find UserTransferApplication Record By Record Id Success';
export const FIND_USER_TRANSFER_APPLICATION_RECORD_BY_RECORD_ID_ERROR = '[UserTransferApplication] Find UserTransferApplication Record By Record Id Error';
export const START_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Start UserTransferApplication Task';
export const START_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Start UserTransferApplication Task Success';
export const START_USER_TRANSFER_APPLICATION_TASK_ERROR = '[UserTransferApplication] Start UserTransferApplication Task Error';
export const CLAIM_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Claim UserTransferApplication Task';
export const CLAIM_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Claim UserTransferApplication Task Success';
export const RELEASE_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Release UserTransferApplication Task';
export const RELEASE_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Release UserTransferApplication Task Success';
export const COMPLETE_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Complete UserTransferApplication Task';
export const COMPLETE_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Complete UserTransferApplication Task Success';
export const COMPLETE_USER_TRANSFER_APPLICATION_TASK_ERROR = '[UserTransferApplication] Complete UserTransferApplication Task Error';
export const CANCEL_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Cancel UserTransferApplication Task';
export const CANCEL_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Cancel UserTransferApplication Task Success';
export const CANCEL_USER_TRANSFER_APPLICATION_TASK_ERROR = '[UserTransferApplication] Cancel UserTransferApplication Task Error';
export const REMOVE_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Remove UserTransferApplication Task';
export const REMOVE_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Remove UserTransferApplication Task Success';
export const REMOVE_USER_TRANSFER_APPLICATION_TASK_ERROR = '[UserTransferApplication] Remove UserTransferApplication Task Error';

export const FIND_PAGED_USER_TRANSFER_APPLICATIONS = '[UserTransferApplication] Find Paged UserTransferApplications';
export const FIND_PAGED_USER_TRANSFER_APPLICATIONS_SUCCESS = '[UserTransferApplication] Find Paged UserTransferApplications Success';
export const FIND_PAGED_USER_TRANSFER_APPLICATIONS_ERROR = '[UserTransferApplication] Find Paged UserTransferApplications Error';
export const FIND_USER_TRANSFER_APPLICATION_BY_REFERENCE_NO = '[UserTransferApplication] Find Assigned UserTransferApplication By Reference No';
export const FIND_USER_TRANSFER_APPLICATION_BY_REFERENCE_NO_SUCCESS = '[UserTransferApplication] Find Assigned UserTransferApplication By Reference No Success';
export const FIND_USER_TRANSFER_APPLICATION_BY_REFERENCE_NO_ERROR = '[UserTransferApplication] Find Assigned UserTransferApplication By Reference No Error';
export const UPDATE_USER_TRANSFER_APPLICATION = '[UserTransferApplication] Update UserTransferApplication';
export const UPDATE_USER_TRANSFER_APPLICATION_SUCCESS = '[UserTransferApplication] Update UserTransferApplication Success';
export const UPDATE_USER_TRANSFER_APPLICATION_ERROR = '[UserTransferApplication] Update UserTransferApplication Error';

export const QUERY_USER_TRANSFER_APPLICATION_TASK = '[UserTransferApplication] Query UserTransferApplication task';
export const QUERY_USER_TRANSFER_APPLICATION_TASK_SUCCESS = '[UserTransferApplication] Query UserTransferApplication task success';
export const QUERY_USER_TRANSFER_APPLICATION_TASK_ERROR = '[UserTransferApplication] Query UserTransferApplication task error';
export const LOAD_USER_TRANSFER_APPLICATION = '[UserTransferApplication] Load UserTransferApplication';
export const RESET_USER_TRANSFER_APPLICATION = '[UserTransferApplication] Reset UserTransferApplication';


// navigation
export const NAVIGATE_TO_ASSIGNED_INBOX = '[UserTransferApplication] Navigate to Assigned Inbox';
export const NAVIGATE_TO_POOLED_INBOX = '[UserTransferApplication] Navigate to Pooled Inbox';

export const findUserTransferApplicationByReferenceNoAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findUserTransferApplicationByReferenceNoSuccessAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_BY_REFERENCE_NO_SUCCESS,
    props<UserTransferApplication>());

export const findUserTransferApplicationByReferenceNoErrorAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedUserTransferApplicationsAction = createAction(
    FIND_ASSIGNED_USER_TRANSFER_APPLICATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedUserTransferApplicationsSuccessAction = createAction(
    FIND_ASSIGNED_USER_TRANSFER_APPLICATIONS_SUCCESS,
    props<UserTransferApplicationTaskSummaryResult>());

export const findAssignedUserTransferApplicationsErrorAction = createAction(
    FIND_ASSIGNED_USER_TRANSFER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findPooledUserTransferApplicationsAction = createAction(
    FIND_POOLED_USER_TRANSFER_APPLICATIONS,
    props<{ filter: string, page: number }>());

export const findPooledUserTransferApplicationsSuccessAction = createAction(
    FIND_POOLED_USER_TRANSFER_APPLICATIONS_SUCCESS,
    props<UserTransferApplicationTaskSummaryResult>());

export const findPooledUserTransferApplicationsErrorAction = createAction(
    FIND_POOLED_USER_TRANSFER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedUserTransferApplicationsAction = createAction(
    FIND_ARCHIVED_USER_TRANSFER_APPLICATIONS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, page: number }>());

export const findArchivedUserTransferApplicationsSuccessAction = createAction(
    FIND_ARCHIVED_USER_TRANSFER_APPLICATIONS_SUCCESS,
    props<UserTransferApplicationRecordSummaryResult>());

export const findArchivedUserTransferApplicationsErrorAction = createAction(
    FIND_ARCHIVED_USER_TRANSFER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const countUserTransferApplicationTaskAction = createAction(
    COUNT_USER_TRANSFER_APPLICATION_TASK);

export const countUserTransferApplicationTaskSuccessAction = createAction(
    COUNT_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<TaskCount>());

export const countUserTransferApplicationTaskErrorAction = createAction(
    COUNT_USER_TRANSFER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const findPagedUserTransferApplicationsAction = createAction(
    FIND_PAGED_USER_TRANSFER_APPLICATIONS,
    props<{ filter: string, page: number }>());

export const findPagedUserTransferApplicationsSuccessAction = createAction(
    FIND_PAGED_USER_TRANSFER_APPLICATIONS_SUCCESS,
    props<UserTransferApplicationResult>());

export const findPagedUserTransferApplicationsErrorAction = createAction(
    FIND_PAGED_USER_TRANSFER_APPLICATIONS_ERROR,
    props<ApplicationError>());

export const findUserTransferApplicationTaskByTaskIdAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findUserTransferApplicationTaskByTaskIdSuccessAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_TASK_BY_TASK_ID_SUCCESS,
    props<UserTransferApplicationTaskSummary>());

export const findUserTransferApplicationTaskByTaskIdErrorAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findUserTransferApplicationRecordByRecordIdAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findUserTransferApplicationRecordByRecordIdSuccessAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<UserTransferApplicationRecordSummary>());

export const findUserTransferApplicationRecordByRecordIdErrorAction = createAction(
    FIND_USER_TRANSFER_APPLICATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimUserTransferApplicationTaskAction = createAction(
    CLAIM_USER_TRANSFER_APPLICATION_TASK,
    props<{ taskIds: string[] }>());

export const claimUserTransferApplicationTaskSuccessAction = createAction(
    CLAIM_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseUserTransferApplicationTaskAction = createAction(
    RELEASE_USER_TRANSFER_APPLICATION_TASK,
    props<{ taskId: string }>());

export const releaseUserTransferApplicationTaskSuccessAction = createAction(
    RELEASE_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeUserTransferApplicationTaskAction = createAction(
    COMPLETE_USER_TRANSFER_APPLICATION_TASK,
    props<{ taskId: string }>());

export const completeUserTransferApplicationTaskSuccessAction = createAction(
    COMPLETE_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelUserTransferApplicationTaskAction = createAction(
    CANCEL_USER_TRANSFER_APPLICATION_TASK,
    props<UserTransferApplicationTaskSummary>());

export const cancelUserTransferApplicationTaskSuccessAction = createAction(
    CANCEL_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelUserTransferApplicationTaskErrorAction = createAction(
    CANCEL_USER_TRANSFER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const startUserTransferApplicationTaskAction = createAction(
    START_USER_TRANSFER_APPLICATION_TASK,
    props<UserTransferApplicationTaskStarter>());

export const startUserTransferApplicationTaskSuccessAction = createAction(
    START_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startUserTransferApplicationTaskErrorAction = createAction(
    START_USER_TRANSFER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const updateUserTransferApplicationAction = createAction(
    UPDATE_USER_TRANSFER_APPLICATION,
    props<UserTransferApplication>());

export const updateUserTransferApplicationSuccessAction = createAction(
    UPDATE_USER_TRANSFER_APPLICATION_SUCCESS,
    props<UserTransferApplication>());

export const updateUserTransferApplicationErrorAction = createAction(
    UPDATE_USER_TRANSFER_APPLICATION_ERROR,
    props<ApplicationError>());

export const removeUserTransferApplicationTaskAction = createAction(
    REMOVE_USER_TRANSFER_APPLICATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeUserTransferApplicationTaskSuccessAction = createAction(
    REMOVE_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeUserTransferApplicationTaskErrorAction = createAction(
    REMOVE_USER_TRANSFER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const queryUserTransferApplicationTaskAction = createAction(
    QUERY_USER_TRANSFER_APPLICATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryUserTransferApplicationTaskSuccessAction = createAction(
    QUERY_USER_TRANSFER_APPLICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryUserTransferApplicationTaskErrorAction = createAction(
    QUERY_USER_TRANSFER_APPLICATION_TASK_ERROR,
    props<ApplicationError>());

export const loadUserTransferApplicationAction = createAction(
    LOAD_USER_TRANSFER_APPLICATION,
    props<UserTransferApplication>());

export const resetUserTransferApplicationAction = createAction(
    RESET_USER_TRANSFER_APPLICATION);


// navigation
export const navigateToAssignedInboxAction = createAction(
    NAVIGATE_TO_ASSIGNED_INBOX);
export const navigateToPooledInboxAction = createAction(
    NAVIGATE_TO_POOLED_INBOX);
