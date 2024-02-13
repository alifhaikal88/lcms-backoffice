import {Action, createAction, props} from '@ngrx/store';
import {
    ContributionRevision,
    ContributionRevisionRecordSummary,
    ContributionRevisionRecordSummaryResult,
    ContributionRevisionResult,
    ContributionRevisionTaskSummary,
    ContributionRevisionTaskSummaryResult
} from '@app/shared/models/contribution-revision.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributionRevisionTaskStarter} from "@app/shared/models/contribution-revision-task-starter.model";

export const FIND_ASSIGNED_CONTRIBUTION_REVISIONS = '[ContributionRevision] Find Assigned ContributionRevisions';
export const FIND_ASSIGNED_CONTRIBUTION_REVISIONS_SUCCESS = '[ContributionRevision] Find Assigned ContributionRevisions Success';
export const FIND_ASSIGNED_CONTRIBUTION_REVISIONS_ERROR = '[ContributionRevision] Find Assigned ContributionRevisions Error';
export const FIND_POOLED_CONTRIBUTION_REVISIONS = '[ContributionRevision] Find Pooled ContributionRevisions';
export const FIND_POOLED_CONTRIBUTION_REVISIONS_SUCCESS = '[ContributionRevision] Find Pooled ContributionRevisions Success';
export const FIND_POOLED_CONTRIBUTION_REVISIONS_ERROR = '[ContributionRevision] Find Pooled ContributionRevisions Error';

export const FIND_RECORD_CONTRIBUTION_REVISIONS = '[ContributionRevision] Find Archived ContributionRevisions';
export const FIND_RECORD_CONTRIBUTION_REVISIONS_SUCCESS = '[ContributionRevision] Find Archived ContributionRevisions Success';
export const FIND_RECORD_CONTRIBUTION_REVISIONS_ERROR = '[ContributionRevision] Find Archived ContributionRevisions Error';

export const FIND_ARCHIVED_CONTRIBUTION_REVISIONS = '[ContributionRevision] Find Archived ContributionRevisions';
export const FIND_ARCHIVED_CONTRIBUTION_REVISIONS_SUCCESS = '[ContributionRevision] Find Archived ContributionRevisions Success';
export const FIND_ARCHIVED_CONTRIBUTION_REVISIONS_ERROR = '[ContributionRevision] Find Archived ContributionRevisions Error';

export const COUNT_ASSIGNED_CONTRIBUTION_REVISION = '[ContributionRevision] Count Assigned ContributionRevisions';
export const COUNT_ASSIGNED_CONTRIBUTION_REVISION_SUCCESS = '[ContributionRevision] Count Assigned ContributionRevisions Success';
export const COUNT_ASSIGNED_CONTRIBUTION_REVISION_ERROR = '[ContributionRevision] Count Assigned ContributionRevisions Error';
export const COUNT_POOLED_CONTRIBUTION_REVISION = '[ContributionRevision] Count Pooled ContributionRevisions';
export const COUNT_POOLED_CONTRIBUTION_REVISION_SUCCESS = '[ContributionRevision] Count Pooled ContributionRevisions Success';
export const COUNT_POOLED_CONTRIBUTION_REVISION_ERROR = '[ContributionRevision] Count Pooled ContributionRevisions Error';

export const FIND_CONTRIBUTION_REVISION_TASK_BY_TASK_ID = '[ContributionRevision] Find ContributionRevision Task By Task Id';
export const FIND_CONTRIBUTION_REVISION_TASK_BY_TASK_ID_SUCCESS = '[ContributionRevision] Find ContributionRevision Task By Task Id Success';
export const FIND_CONTRIBUTION_REVISION_TASK_BY_TASK_ID_ERROR = '[ContributionRevision] Find ContributionRevision Task By Task Id Error';
export const FIND_CONTRIBUTION_REVISION_RECORD_BY_RECORD_ID = '[ContributionRevision] Find ContributionRevision Record By Record Id';
export const FIND_CONTRIBUTION_REVISION_RECORD_BY_RECORD_ID_SUCCESS = '[ContributionRevision] Find ContributionRevision Record By Record Id Success';
export const FIND_CONTRIBUTION_REVISION_RECORD_BY_RECORD_ID_ERROR = '[ContributionRevision] Find ContributionRevision Record By Record Id Error';
export const START_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Start ContributionRevision Task';
export const START_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Start ContributionRevision Task Success';
export const START_CONTRIBUTION_REVISION_TASK_ERROR = '[ContributionRevision] Start ContributionRevision Task Error';
export const CLAIM_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Claim ContributionRevision Task';
export const CLAIM_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Claim ContributionRevision Task Success';
export const RELEASE_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Release ContributionRevision Task';
export const RELEASE_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Release ContributionRevision Task Success';
export const COMPLETE_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Complete ContributionRevision Task';
export const COMPLETE_AND_PRINT_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Complete And Print ContributionRevision Task';
export const COMPLETE_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Complete ContributionRevision Task Success';
export const COMPLETE_CONTRIBUTION_REVISION_TASK_ERROR = '[ContributionRevision] Complete ContributionRevision Task Error';
export const CANCEL_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Cancel ContributionRevision Task';
export const CANCEL_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Cancel ContributionRevision Task Success';
export const CANCEL_CONTRIBUTION_REVISION_TASK_ERROR = '[ContributionRevision] Cancel ContributionRevision Task Error';
export const REMOVE_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Remove ContributionRevision Task';
export const REMOVE_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Remove ContributionRevision Task Success';
export const REMOVE_CONTRIBUTION_REVISION_TASK_ERROR = '[ContributionRevision] Remove ContributionRevision Task Error';

export const FIND_PAGED_CONTRIBUTION_REVISIONS = '[ContributionRevision] Find Paged ContributionRevisions';
export const FIND_PAGED_CONTRIBUTION_REVISIONS_SUCCESS = '[ContributionRevision] Find Paged ContributionRevisions Success';
export const FIND_PAGED_CONTRIBUTION_REVISIONS_ERROR = '[ContributionRevision] Find Paged ContributionRevisions Error';
export const FIND_CONTRIBUTION_REVISION_BY_REFERENCE_NO = '[ContributionRevision] Find Assigned ContributionRevision By Reference No';
export const FIND_CONTRIBUTION_REVISION_BY_REFERENCE_NO_SUCCESS = '[ContributionRevision] Find Assigned ContributionRevision By Reference No Success';
export const FIND_CONTRIBUTION_REVISION_BY_REFERENCE_NO_ERROR = '[ContributionRevision] Find Assigned ContributionRevision By Reference No Error';
export const UPDATE_CONTRIBUTION_REVISION = '[ContributionRevision] Update ContributionRevision';
export const UPDATE_CONTRIBUTION_REVISION_SUCCESS = '[ContributionRevision] Update ContributionRevision Success';
export const UPDATE_CONTRIBUTION_REVISION_ERROR = '[ContributionRevision] Update ContributionRevision Error';

export const QUERY_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] Query ContributionRevision task';
export const QUERY_CONTRIBUTION_REVISION_TASK_SUCCESS = '[ContributionRevision] Query ContributionRevision task success';
export const QUERY_CONTRIBUTION_REVISION_TASK_ERROR = '[ContributionRevision] Query ContributionRevision task error';
export const NEW_CONTRIBUTION_REVISION_TASK = '[ContributionRevision] New ContributionRevision';
export const RELOAD_CONTRIBUTION_REVISION_PAGE = '[ContributionRevision] Reload ContributionRevision page';
export const LOAD_CONTRIBUTION_REVISION = '[ContributionRevision] Load ContributionRevision';
export const RESET_CONTRIBUTION_REVISION = '[ContributionRevision] Reset ContributionRevision';

// entry

export const findContributionRevisionByReferenceNoAction = createAction(
    FIND_CONTRIBUTION_REVISION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributionRevisionByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTION_REVISION_BY_REFERENCE_NO_SUCCESS,
    props<ContributionRevision>());

export const findContributionRevisionByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTION_REVISION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordContributionRevisionsAction = createAction(
    FIND_RECORD_CONTRIBUTION_REVISIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordContributionRevisionsSuccessAction = createAction(
    FIND_RECORD_CONTRIBUTION_REVISIONS_SUCCESS,
    props<ContributionRevisionRecordSummaryResult>());

export const findRecordContributionRevisionsErrorAction = createAction(
    FIND_RECORD_CONTRIBUTION_REVISIONS_ERROR,
    props<ApplicationError>());

export const findAssignedContributionRevisionsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_REVISIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributionRevisionsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_REVISIONS_SUCCESS,
    props<ContributionRevisionTaskSummaryResult>());

export const findAssignedContributionRevisionsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_REVISIONS_ERROR,
    props<ApplicationError>());

export const findPooledContributionRevisionsAction = createAction(
    FIND_POOLED_CONTRIBUTION_REVISIONS,
    props<{ filter: string, page: number }>());

export const findPooledContributionRevisionsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTION_REVISIONS_SUCCESS,
    props<ContributionRevisionTaskSummaryResult>());

export const findPooledContributionRevisionsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTION_REVISIONS_ERROR,
    props<ApplicationError>());

export const findArchivedContributionRevisionsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_REVISIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedContributionRevisionsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_REVISIONS_SUCCESS,
    props<ContributionRevisionRecordSummaryResult>());

export const findArchivedContributionRevisionsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_REVISIONS_ERROR,
    props<ApplicationError>());

export const countAssignedContributionRevisionAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_REVISION);

export const countAssignedContributionRevisionSuccessAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_REVISION_SUCCESS,
    props<{ count: number }>());

export const countAssignedContributionRevisionErrorAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_REVISION_ERROR,
    props<ApplicationError>());

export const countPooledContributionRevisionAction = createAction(
    COUNT_POOLED_CONTRIBUTION_REVISION);

export const countPooledContributionRevisionSuccessAction = createAction(
    COUNT_POOLED_CONTRIBUTION_REVISION_SUCCESS,
    props<{ count: number }>());

export const countPooledContributionRevisionErrorAction = createAction(
    COUNT_POOLED_CONTRIBUTION_REVISION_ERROR,
    props<ApplicationError>());

export const findPagedContributionRevisionsAction = createAction(
    FIND_PAGED_CONTRIBUTION_REVISIONS,
    props<{ filter: string, page: number }>());

export const findPagedContributionRevisionsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_REVISIONS_SUCCESS,
    props<ContributionRevisionResult>());

export const findPagedContributionRevisionsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_REVISIONS_ERROR,
    props<ApplicationError>());

export const findContributionRevisionTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTION_REVISION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributionRevisionTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTION_REVISION_TASK_BY_TASK_ID_SUCCESS,
    props<ContributionRevisionTaskSummary>());

export const findContributionRevisionTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTION_REVISION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributionRevisionRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTION_REVISION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributionRevisionRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTION_REVISION_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributionRevisionRecordSummary>());

export const findContributionRevisionRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTION_REVISION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributionRevisionTaskAction = createAction(
    CLAIM_CONTRIBUTION_REVISION_TASK,
    props<{ taskIds: string[] }>());

export const claimContributionRevisionTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseContributionRevisionTaskAction = createAction(
    RELEASE_CONTRIBUTION_REVISION_TASK,
    props<{ taskId: string }>());

export const releaseContributionRevisionTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributionRevisionTaskAction = createAction(
    COMPLETE_CONTRIBUTION_REVISION_TASK,
    props<{ taskId: string }>());

export const completeContributionRevisionTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionRevisionTaskAction = createAction(
    CANCEL_CONTRIBUTION_REVISION_TASK,
    props<ContributionRevisionTaskSummary>());

export const cancelContributionRevisionTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionRevisionTaskErrorAction = createAction(
    CANCEL_CONTRIBUTION_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const startContributionRevisionTaskAction = createAction(
    START_CONTRIBUTION_REVISION_TASK,
    props<ContributionRevisionTaskStarter>());

export const startContributionRevisionTaskSuccessAction = createAction(
    START_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributionRevisionTaskErrorAction = createAction(
    START_CONTRIBUTION_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const updateContributionRevisionAction = createAction(
    UPDATE_CONTRIBUTION_REVISION,
    props<ContributionRevision>());

export const updateContributionRevisionSuccessAction = createAction(
    UPDATE_CONTRIBUTION_REVISION_SUCCESS,
    props<ContributionRevision>());

export const updateContributionRevisionErrorAction = createAction(
    UPDATE_CONTRIBUTION_REVISION_ERROR,
    props<ApplicationError>());

export const removeContributionRevisionTaskAction = createAction(
    REMOVE_CONTRIBUTION_REVISION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributionRevisionTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributionRevisionTaskErrorAction = createAction(
    REMOVE_CONTRIBUTION_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const queryContributionRevisionTaskAction = createAction(
    QUERY_CONTRIBUTION_REVISION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributionRevisionTaskSuccessAction = createAction(
    QUERY_CONTRIBUTION_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributionRevisionTaskErrorAction = createAction(
    QUERY_CONTRIBUTION_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const newContributionRevisionTaskAction = createAction(
    NEW_CONTRIBUTION_REVISION_TASK);

export const reloadContributionRevisionPageAction = createAction(
    RELOAD_CONTRIBUTION_REVISION_PAGE);

export const loadContributionRevisionAction = createAction(
    LOAD_CONTRIBUTION_REVISION,
    props<ContributionRevision>());

export const resetContributionRevisionAction = createAction(
    RESET_CONTRIBUTION_REVISION);

//  entry
