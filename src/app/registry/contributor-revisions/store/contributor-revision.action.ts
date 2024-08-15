import {createAction, props} from '@ngrx/store';
import {
    ContributorRevision,
    ContributorRevisionRecordSummary,
    ContributorRevisionRecordSummaryResult,
    ContributorRevisionResult,
    ContributorRevisionTaskSummary,
    ContributorRevisionTaskSummaryResult
} from '@app/shared/models/contributor-revision.model';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributorRevisionSingleTaskStarter} from "@app/shared/models/contributor-revision-task-starter.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {ContributorRevisionBundleTaskStarter} from "@app/shared/models/contributor-revision-bundle-task-starter.model";
import {ContributorRevisionTransaction} from "@app/shared/models/contributor-revision-transaction.model";

export const FIND_ASSIGNED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Assigned ContributorRevisions';
export const FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Assigned ContributorRevisions Success';
export const FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Assigned ContributorRevisions Error';
export const FIND_POOLED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Pooled ContributorRevisions';
export const FIND_POOLED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Pooled ContributorRevisions Success';
export const FIND_POOLED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Pooled ContributorRevisions Error';
export const FIND_ARCHIVED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Archived ContributorRevisions';
export const FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Archived ContributorRevisions Success';
export const FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Archived ContributorRevisions Error';
export const COUNT_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Count ContributorRevisions Task';
export const COUNT_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Count ContributorRevisions Task Success';
export const COUNT_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Count ContributorRevisions Task Error';

export const FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID = '[ContributorRevision] Find ContributorRevision Task By Task Id';
export const FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_SUCCESS = '[ContributorRevision] Find ContributorRevision Task By Task Id Success';
export const FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_ERROR = '[ContributorRevision] Find ContributorRevision Task By Task Id Error';
export const FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID = '[ContributorRevision] Find ContributorRevision Record By Record Id';
export const FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_SUCCESS = '[ContributorRevision] Find ContributorRevision Record By Record Id Success';
export const FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_ERROR = '[ContributorRevision] Find ContributorRevision Record By Record Id Error';
export const START_SINGLE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Start Single ContributorRevision Task';
export const START_SINGLE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Start Single ContributorRevision Task Success';
export const START_SINGLE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Start Single ContributorRevision Task Error';
export const START_BUNDLE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Start  Bundle ContributorRevision Task';
export const START_BUNDLE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Start Bundle ContributorRevision Task Success';
export const START_BUNDLE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Start Bundle ContributorRevision Task Error';
export const CLAIM_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Claim ContributorRevision Task';
export const CLAIM_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Claim ContributorRevision Task Success';
export const CLAIM_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Claim ContributorRevision Task Error';
export const RELEASE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Release ContributorRevision Task';
export const RELEASE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Release ContributorRevision Task Success';
export const RELEASE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Release ContributorRevision Task Error';
export const COMPLETE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Complete ContributorRevision Task';
export const COMPLETE_AND_PRINT_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Complete And Print ContributorRevision Task';
export const COMPLETE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Complete ContributorRevision Task Success';
export const COMPLETE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Complete ContributorRevision Task Error';
export const CANCEL_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Cancel ContributorRevision Task';
export const CANCEL_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Cancel ContributorRevision Task Success';
export const CANCEL_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Cancel ContributorRevision Task Error';
export const REMOVE_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Remove ContributorRevision Task';
export const REMOVE_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Remove ContributorRevision Task Success';
export const REMOVE_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Remove ContributorRevision Task Error';

export const FIND_PAGED_CONTRIBUTOR_REVISIONS = '[ContributorRevision] Find Paged ContributorRevisions';
export const FIND_PAGED_CONTRIBUTOR_REVISIONS_SUCCESS = '[ContributorRevision] Find Paged ContributorRevisions Success';
export const FIND_PAGED_CONTRIBUTOR_REVISIONS_ERROR = '[ContributorRevision] Find Paged ContributorRevisions Error';
export const FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO = '[ContributorRevision] Find Assigned ContributorRevision By Reference No';
export const FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_SUCCESS = '[ContributorRevision] Find Assigned ContributorRevision By Reference No Success';
export const FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_ERROR = '[ContributorRevision] Find Assigned ContributorRevision By Reference No Error';
export const UPDATE_CONTRIBUTOR_REVISION = '[ContributorRevision] Update ContributorRevision';
export const UPDATE_CONTRIBUTOR_REVISION_SUCCESS = '[ContributorRevision] Update ContributorRevision Success';
export const UPDATE_CONTRIBUTOR_REVISION_ERROR = '[ContributorRevision] Update ContributorRevision Error';

export const QUERY_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] Query ContributorRevision task';
export const QUERY_CONTRIBUTOR_REVISION_TASK_SUCCESS = '[ContributorRevision] Query ContributorRevision task success';
export const QUERY_CONTRIBUTOR_REVISION_TASK_ERROR = '[ContributorRevision] Query ContributorRevision task error';
export const NEW_CONTRIBUTOR_REVISION_TASK = '[ContributorRevision] New ContributorRevision';
export const RELOAD_CONTRIBUTOR_REVISION_PAGE = '[ContributorRevision] Reload ContributorRevision page';
export const LOAD_CONTRIBUTOR_REVISION = '[ContributorRevision] Load ContributorRevision';
export const RESET_CONTRIBUTOR_REVISION = '[ContributorRevision] Reset ContributorRevision';

// transaction
export const FIND_CONTRIBUTOR_REVISION_TRANSACTIONS = '[ContributorRevision] Find Contributor_Revision Transactions';
export const FIND_CONTRIBUTOR_REVISION_TRANSACTIONS_SUCCESS = '[ContributorRevision] Find Contributor_Revision TransactionsSuccess';
export const FIND_CONTRIBUTOR_REVISION_TRANSACTIONS_ERROR = '[ContributorRevision] Find Contributor_Revision Transactions Error';
export const ADD_CONTRIBUTOR_REVISION_TRANSACTION = '[ContributorRevision] Add Contributor_Revision Transaction';
export const ADD_CONTRIBUTOR_REVISION_TRANSACTION_SUCCESS = '[ContributorRevision] Add Contributor_Revision Transaction Success';
export const ADD_CONTRIBUTOR_REVISION_TRANSACTION_ERROR = '[ContributorRevision] Add Contributor_Revision Transaction Error';
export const UPDATE_CONTRIBUTOR_REVISION_TRANSACTION = '[ContributorRevision] Update Contributor_Revision Transaction';
export const UPDATE_CONTRIBUTOR_REVISION_TRANSACTION_SUCCESS = '[ContributorRevision] Update Contributor_Revision Transaction Success';
export const UPDATE_CONTRIBUTOR_REVISION_TRANSACTION_ERROR = '[ContributorRevision] Update Contributor_Revision Transaction Error';
export const DELETE_CONTRIBUTOR_REVISION_TRANSACTION = '[ContributorRevision] Delete Contributor_Revision Transaction';
export const DELETE_CONTRIBUTOR_REVISION_TRANSACTION_SUCCESS = '[ContributorRevision] Delete Contributor_Revision Transaction Success';
export const DELETE_CONTRIBUTOR_REVISION_TRANSACTION_ERROR = '[ContributorRevision] Delete Contributor_Revision Transaction Error';


// business
export const DOWNLOAD_CONTRIBUTOR_REVISION_TEMPLATE = '[EmployeeRegistration] Download ContributorRevision  TEMPLATE';
export const DOWNLOAD_CONTRIBUTOR_REVISION_TEMPLATE_SUCCESS = '[EmployeeRegistration] ContributorRevision  TEMPLATE Success';
export const DOWNLOAD_CONTRIBUTOR_REVISION_TEMPLATE_ERROR = '[EmployeeRegistration] ContributorRevision TEMPLATE Error';


export const findContributorRevisionByReferenceNoAction = createAction(
    FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributorRevisionByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_SUCCESS,
    props<ContributorRevision>());

export const findContributorRevisionByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedContributorRevisionsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_REVISIONS,
    props<{ filter?: string, limit?: number, page?: number }>());

export const findAssignedContributorRevisionsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionTaskSummaryResult>());

export const findAssignedContributorRevisionsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findPooledContributorRevisionsAction = createAction(
    FIND_POOLED_CONTRIBUTOR_REVISIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledContributorRevisionsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionTaskSummaryResult>());

export const findPooledContributorRevisionsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findArchivedContributorRevisionsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_REVISIONS,
    props<{
        filter: string,
        fromDate: Date,
        toDate: Date,
        limit: number,
        page: number
    }>());

export const findArchivedContributorRevisionsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionRecordSummaryResult>());

export const findArchivedContributorRevisionsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const countContributorRevisionTaskAction = createAction(
    COUNT_CONTRIBUTOR_REVISION_TASK);

export const countContributorRevisionTaskSuccessAction = createAction(
    COUNT_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<TaskCount>());

export const countContributorRevisionTaskErrorAction = createAction(
    COUNT_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const findPagedContributorRevisionsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_REVISIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributorRevisionsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_REVISIONS_SUCCESS,
    props<ContributorRevisionResult>());

export const findPagedContributorRevisionsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_REVISIONS_ERROR,
    props<ApplicationError>());

export const findContributorRevisionTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributorRevisionTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_SUCCESS,
    props<ContributorRevisionTaskSummary>());

export const findContributorRevisionTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributorRevisionRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributorRevisionRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributorRevisionRecordSummary>());

export const findContributorRevisionRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributorRevisionTaskAction = createAction(
    CLAIM_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string }>());

export const claimContributorRevisionTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseContributorRevisionTaskAction = createAction(
    RELEASE_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string }>());

export const releaseContributorRevisionTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorRevisionTaskAction = createAction(
    COMPLETE_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string }>());

export const completeContributorRevisionTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorRevisionTaskAction = createAction(
    CANCEL_CONTRIBUTOR_REVISION_TASK,
    props<ContributorRevisionTaskSummary>());

export const cancelContributorRevisionTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorRevisionTaskErrorAction = createAction(
    CANCEL_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const startSingleContributorRevisionTaskAction = createAction(
    START_SINGLE_CONTRIBUTOR_REVISION_TASK,
    props<ContributorRevisionSingleTaskStarter>());

export const startContributorRevisionTaskSuccessAction = createAction(
    START_SINGLE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startSingleContributorRevisionTaskErrorAction = createAction(
    START_SINGLE_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const startBundleContributorRevisionTaskAction = createAction(
    START_BUNDLE_CONTRIBUTOR_REVISION_TASK,
    props<ContributorRevisionBundleTaskStarter>());

export const startBundleContributorRevisionTaskSuccessAction = createAction(
    START_BUNDLE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startBundleContributorRevisionTaskErrorAction = createAction(
    START_BUNDLE_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const updateContributorRevisionAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION,
    props<ContributorRevision>());

export const updateContributorRevisionSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_SUCCESS,
    props<ContributorRevision>());

export const updateContributorRevisionErrorAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_ERROR,
    props<ApplicationError>());

export const removeContributorRevisionTaskAction = createAction(
    REMOVE_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributorRevisionTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributorRevisionTaskErrorAction = createAction(
    REMOVE_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const queryContributorRevisionTaskAction = createAction(
    QUERY_CONTRIBUTOR_REVISION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributorRevisionTaskSuccessAction = createAction(
    QUERY_CONTRIBUTOR_REVISION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributorRevisionTaskErrorAction = createAction(
    QUERY_CONTRIBUTOR_REVISION_TASK_ERROR,
    props<ApplicationError>());

export const newContributorRevisionTaskAction = createAction(
    NEW_CONTRIBUTOR_REVISION_TASK);

export const reloadContributorRevisionPageAction = createAction(
    RELOAD_CONTRIBUTOR_REVISION_PAGE);

export const loadContributorRevisionAction = createAction(
    LOAD_CONTRIBUTOR_REVISION,
    props<ContributorRevision>());

export const resetContributorRevisionAction = createAction(
    RESET_CONTRIBUTOR_REVISION);


// transaction
export const findContributorRevisionTransactionsAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TRANSACTIONS,
    props<ContributorRevision>());

export const findContributorRevisionTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributorRevisionTransaction[] }>());

export const findContributorRevisionTransactionsErrorAction = createAction(
    FIND_CONTRIBUTOR_REVISION_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addContributorRevisionTransactionAction = createAction(
    ADD_CONTRIBUTOR_REVISION_TRANSACTION,
    props<{
        revision: ContributorRevision,
        transaction: ContributorRevisionTransaction
    }>());

export const addContributorRevisionTransactionSuccessAction = createAction(
    ADD_CONTRIBUTOR_REVISION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorRevisionTransactionErrorAction = createAction(
    ADD_CONTRIBUTOR_REVISION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateContributorRevisionTransactionAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_TRANSACTION,
    props<{
        revision: ContributorRevision,
        transaction: ContributorRevisionTransaction }>());

export const updateContributorRevisionTransactionSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorRevisionTransactionErrorAction = createAction(
    UPDATE_CONTRIBUTOR_REVISION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteContributorRevisionTransactionAction = createAction(
    DELETE_CONTRIBUTOR_REVISION_TRANSACTION,
    props<{
        revision: ContributorRevision,
        transaction: ContributorRevisionTransaction
    }>());

export const deleteContributorRevisionTransactionSuccessAction = createAction(
    DELETE_CONTRIBUTOR_REVISION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorRevisionTransactionErrorAction = createAction(
    DELETE_CONTRIBUTOR_REVISION_TRANSACTION_ERROR,
    props<ApplicationError>());


//  business

export const downloadContributorRevisionTemplateAction = createAction(
    DOWNLOAD_CONTRIBUTOR_REVISION_TEMPLATE);

export const downloadContributorRevisionTemplateSuccessAction = createAction(
    DOWNLOAD_CONTRIBUTOR_REVISION_TEMPLATE_SUCCESS,
    props<ApplicationSuccess>());

export const downloadContributorRevisionErrorAction = createAction(
    DOWNLOAD_CONTRIBUTOR_REVISION_TEMPLATE_ERROR,
    props<ApplicationError>());

