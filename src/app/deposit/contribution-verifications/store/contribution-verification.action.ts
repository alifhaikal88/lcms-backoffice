import {createAction, props} from '@ngrx/store';
import {
    ContributionVerification,
    ContributionVerificationRecordSummary,
    ContributionVerificationRecordSummaryResult,
    ContributionVerificationResult,
    ContributionVerificationTaskSummary,
    ContributionVerificationTaskSummaryResult
} from '@app/shared/models/contribution-verification.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributionVerificationTaskStarter} from "@app/shared/models/contribution-verification-task-starter.model";
import {ContributionVerificationTransaction} from "@app/shared/models/contribution-verification-transaction.model";

export const FIND_ASSIGNED_CONTRIBUTION_VERIFICATIONS = '[ContributionVerification] Find Assigned ContributionVerifications';
export const FIND_ASSIGNED_CONTRIBUTION_VERIFICATIONS_SUCCESS = '[ContributionVerification] Find Assigned ContributionVerifications Success';
export const FIND_ASSIGNED_CONTRIBUTION_VERIFICATIONS_ERROR = '[ContributionVerification] Find Assigned ContributionVerifications Error';
export const FIND_POOLED_CONTRIBUTION_VERIFICATIONS = '[ContributionVerification] Find Pooled ContributionVerifications';
export const FIND_POOLED_CONTRIBUTION_VERIFICATIONS_SUCCESS = '[ContributionVerification] Find Pooled ContributionVerifications Success';
export const FIND_POOLED_CONTRIBUTION_VERIFICATIONS_ERROR = '[ContributionVerification] Find Pooled ContributionVerifications Error';

export const FIND_RECORD_CONTRIBUTION_VERIFICATIONS = '[ContributionVerification] Find Archived ContributionVerifications';
export const FIND_RECORD_CONTRIBUTION_VERIFICATIONS_SUCCESS = '[ContributionVerification] Find Archived ContributionVerifications Success';
export const FIND_RECORD_CONTRIBUTION_VERIFICATIONS_ERROR = '[ContributionVerification] Find Archived ContributionVerifications Error';

export const FIND_ARCHIVED_CONTRIBUTION_VERIFICATIONS = '[ContributionVerification] Find Archived ContributionVerifications';
export const FIND_ARCHIVED_CONTRIBUTION_VERIFICATIONS_SUCCESS = '[ContributionVerification] Find Archived ContributionVerifications Success';
export const FIND_ARCHIVED_CONTRIBUTION_VERIFICATIONS_ERROR = '[ContributionVerification] Find Archived ContributionVerifications Error';

export const COUNT_ASSIGNED_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Count Assigned ContributionVerifications';
export const COUNT_ASSIGNED_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Count Assigned ContributionVerifications Success';
export const COUNT_ASSIGNED_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Count Assigned ContributionVerifications Error';
export const COUNT_POOLED_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Count Pooled ContributionVerifications';
export const COUNT_POOLED_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Count Pooled ContributionVerifications Success';
export const COUNT_POOLED_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Count Pooled ContributionVerifications Error';

export const FIND_CONTRIBUTION_VERIFICATION_TASK_BY_TASK_ID = '[ContributionVerification] Find ContributionVerification Task By Task Id';
export const FIND_CONTRIBUTION_VERIFICATION_TASK_BY_TASK_ID_SUCCESS = '[ContributionVerification] Find ContributionVerification Task By Task Id Success';
export const FIND_CONTRIBUTION_VERIFICATION_TASK_BY_TASK_ID_ERROR = '[ContributionVerification] Find ContributionVerification Task By Task Id Error';
export const FIND_CONTRIBUTION_VERIFICATION_RECORD_BY_RECORD_ID = '[ContributionVerification] Find ContributionVerification Record By Record Id';
export const FIND_CONTRIBUTION_VERIFICATION_RECORD_BY_RECORD_ID_SUCCESS = '[ContributionVerification] Find ContributionVerification Record By Record Id Success';
export const FIND_CONTRIBUTION_VERIFICATION_RECORD_BY_RECORD_ID_ERROR = '[ContributionVerification] Find ContributionVerification Record By Record Id Error';
export const START_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Start ContributionVerification Task';
export const START_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Start ContributionVerification Task Success';
export const START_CONTRIBUTION_VERIFICATION_TASK_ERROR = '[ContributionVerification] Start ContributionVerification Task Error';
export const CLAIM_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Claim ContributionVerification Task';
export const CLAIM_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Claim ContributionVerification Task Success';
export const RELEASE_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Release ContributionVerification Task';
export const RELEASE_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Release ContributionVerification Task Success';
export const COMPLETE_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Complete ContributionVerification Task';
export const COMPLETE_AND_PRINT_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Complete And Print ContributionVerification Task';
export const COMPLETE_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Complete ContributionVerification Task Success';
export const COMPLETE_CONTRIBUTION_VERIFICATION_TASK_ERROR = '[ContributionVerification] Complete ContributionVerification Task Error';
export const CANCEL_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Cancel ContributionVerification Task';
export const CANCEL_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Cancel ContributionVerification Task Success';
export const CANCEL_CONTRIBUTION_VERIFICATION_TASK_ERROR = '[ContributionVerification] Cancel ContributionVerification Task Error';
export const REMOVE_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Remove ContributionVerification Task';
export const REMOVE_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Remove ContributionVerification Task Success';
export const REMOVE_CONTRIBUTION_VERIFICATION_TASK_ERROR = '[ContributionVerification] Remove ContributionVerification Task Error';

export const FIND_PAGED_CONTRIBUTION_VERIFICATIONS = '[ContributionVerification] Find Paged ContributionVerifications';
export const FIND_PAGED_CONTRIBUTION_VERIFICATIONS_SUCCESS = '[ContributionVerification] Find Paged ContributionVerifications Success';
export const FIND_PAGED_CONTRIBUTION_VERIFICATIONS_ERROR = '[ContributionVerification] Find Paged ContributionVerifications Error';
export const FIND_CONTRIBUTION_VERIFICATION_BY_REFERENCE_NO = '[ContributionVerification] Find Assigned ContributionVerification By Reference No';
export const FIND_CONTRIBUTION_VERIFICATION_BY_REFERENCE_NO_SUCCESS = '[ContributionVerification] Find Assigned ContributionVerification By Reference No Success';
export const FIND_CONTRIBUTION_VERIFICATION_BY_REFERENCE_NO_ERROR = '[ContributionVerification] Find Assigned ContributionVerification By Reference No Error';
export const UPDATE_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Update ContributionVerification';
export const UPDATE_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Update ContributionVerification Success';
export const UPDATE_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Update ContributionVerification Error';

export const QUERY_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] Query ContributionVerification task';
export const QUERY_CONTRIBUTION_VERIFICATION_TASK_SUCCESS = '[ContributionVerification] Query ContributionVerification task success';
export const QUERY_CONTRIBUTION_VERIFICATION_TASK_ERROR = '[ContributionVerification] Query ContributionVerification task error';
export const NEW_CONTRIBUTION_VERIFICATION_TASK = '[ContributionVerification] New ContributionVerification';
export const RELOAD_CONTRIBUTION_VERIFICATION_PAGE = '[ContributionVerification] Reload ContributionVerification page';
export const LOAD_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Load ContributionVerification';
export const RESET_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Reset ContributionVerification';

// entry
export const FIND_CONTRIBUTION_VERIFICATION_ENTRIES = '[ContributionVerification] Find ContributionVerification Entry';
export const FIND_CONTRIBUTION_VERIFICATION_ENTRIES_SUCCESS = '[ContributionVerification] Find ContributionVerification Entry  Success';
export const FIND_CONTRIBUTION_VERIFICATION_ENTRIES_ERROR = '[ContributionVerification] Find ContributionVerification Entry  Error';
export const ADD_CONTRIBUTION_VERIFICATION_ENTRY = '[ContributionVerification] Add ContributionVerification Entry';
export const ADD_CONTRIBUTION_VERIFICATION_ENTRY_SUCCESS = '[ContributionVerification] Add ContributionVerification Entry  Success';
export const ADD_CONTRIBUTION_VERIFICATION_ENTRY_ERROR = '[ContributionVerification] Add ContributionVerification Entry  Error';
export const UPDATE_CONTRIBUTION_VERIFICATION_ENTRY = '[ContributionVerification] Update ContributionVerification Entry';
export const UPDATE_CONTRIBUTION_VERIFICATION_ENTRY_SUCCESS = '[ContributionVerification] Update ContributionVerification Entry  Success';
export const UPDATE_CONTRIBUTION_VERIFICATION_ENTRY_ERROR = '[ContributionVerification] Update ContributionVerification Entry  Error';
export const DELETE_CONTRIBUTION_VERIFICATION_ENTRY = '[ContributionVerification] Delete ContributionVerification Entry';
export const DELETE_CONTRIBUTION_VERIFICATION_ENTRY_SUCCESS = '[ContributionVerification] Delete ContributionVerification Entry  Success';
export const DELETE_CONTRIBUTION_VERIFICATION_ENTRY_ERROR = '[ContributionVerification] Delete ContributionVerification Entry  Error';
// entry
export const FIND_CONTRIBUTION_VERIFICATION_TRANSACTIONS = '[ContributionVerification] Find ContributionVerification Transaction';
export const FIND_CONTRIBUTION_VERIFICATION_TRANSACTIONS_SUCCESS = '[ContributionVerification] Find ContributionVerification Transaction  Success';
export const FIND_CONTRIBUTION_VERIFICATION_TRANSACTIONS_ERROR = '[ContributionVerification] Find ContributionVerification Transaction  Error';
export const ADD_CONTRIBUTION_VERIFICATION_TRANSACTION = '[ContributionVerification] Add ContributionVerification Transaction';
export const ADD_CONTRIBUTION_VERIFICATION_TRANSACTION_SUCCESS = '[ContributionVerification] Add ContributionVerification Transaction  Success';
export const ADD_CONTRIBUTION_VERIFICATION_TRANSACTION_ERROR = '[ContributionVerification] Add ContributionVerification Transaction  Error';
export const UPDATE_CONTRIBUTION_VERIFICATION_TRANSACTION = '[ContributionVerification] Update ContributionVerification Transaction';
export const UPDATE_CONTRIBUTION_VERIFICATION_TRANSACTION_SUCCESS = '[ContributionVerification] Update ContributionVerification Transaction  Success';
export const UPDATE_CONTRIBUTION_VERIFICATION_TRANSACTION_ERROR = '[ContributionVerification] Update ContributionVerification Transaction  Error';
export const DELETE_CONTRIBUTION_VERIFICATION_TRANSACTION = '[ContributionVerification] Delete ContributionVerification Transaction';
export const DELETE_CONTRIBUTION_VERIFICATION_TRANSACTION_SUCCESS = '[ContributionVerification] Delete ContributionVerification Transaction  Success';
export const DELETE_CONTRIBUTION_VERIFICATION_TRANSACTION_ERROR = '[ContributionVerification] Delete ContributionVerification Transaction  Error';


// testing
export const LINK_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Link ContributionVerification';
export const LINK_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Link ContributionVerification success';
export const LINK_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Link ContributionVerification error';
export const UNLINK_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Unlink ContributionVerification';
export const UNLINK_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Unlink ContributionVerification success';
export const UNLINK_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Unlink ContributionVerification error';
export const RECALCULATE_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Recalculate ContributionVerification';
export const RECALCULATE_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Recalculate ContributionVerification success';
export const RECALCULATE_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Recalculate ContributionVerification error';
export const POST_CONTRIBUTION_VERIFICATION = '[ContributionVerification] Post ContributionVerification';
export const POST_CONTRIBUTION_VERIFICATION_SUCCESS = '[ContributionVerification] Post ContributionVerification success';
export const POST_CONTRIBUTION_VERIFICATION_ERROR = '[ContributionVerification] Post ContributionVerification error';


export const findContributionVerificationByReferenceNoAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributionVerificationByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_BY_REFERENCE_NO_SUCCESS,
    props<ContributionVerification>());

export const findContributionVerificationByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordContributionVerificationsAction = createAction(
    FIND_RECORD_CONTRIBUTION_VERIFICATIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordContributionVerificationsSuccessAction = createAction(
    FIND_RECORD_CONTRIBUTION_VERIFICATIONS_SUCCESS,
    props<ContributionVerificationRecordSummaryResult>());

export const findRecordContributionVerificationsErrorAction = createAction(
    FIND_RECORD_CONTRIBUTION_VERIFICATIONS_ERROR,
    props<ApplicationError>());

export const findAssignedContributionVerificationsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_VERIFICATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributionVerificationsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_VERIFICATIONS_SUCCESS,
    props<ContributionVerificationTaskSummaryResult>());

export const findAssignedContributionVerificationsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_VERIFICATIONS_ERROR,
    props<ApplicationError>());

export const findPooledContributionVerificationsAction = createAction(
    FIND_POOLED_CONTRIBUTION_VERIFICATIONS,
    props<{ filter: string, page: number }>());

export const findPooledContributionVerificationsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTION_VERIFICATIONS_SUCCESS,
    props<ContributionVerificationTaskSummaryResult>());

export const findPooledContributionVerificationsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTION_VERIFICATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedContributionVerificationsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_VERIFICATIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedContributionVerificationsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_VERIFICATIONS_SUCCESS,
    props<ContributionVerificationRecordSummaryResult>());

export const findArchivedContributionVerificationsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_VERIFICATIONS_ERROR,
    props<ApplicationError>());

export const countAssignedContributionVerificationAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_VERIFICATION);

export const countAssignedContributionVerificationSuccessAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<{ count: number }>());

export const countAssignedContributionVerificationErrorAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());

export const countPooledContributionVerificationAction = createAction(
    COUNT_POOLED_CONTRIBUTION_VERIFICATION);

export const countPooledContributionVerificationSuccessAction = createAction(
    COUNT_POOLED_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<{ count: number }>());

export const countPooledContributionVerificationErrorAction = createAction(
    COUNT_POOLED_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());

export const findPagedContributionVerificationsAction = createAction(
    FIND_PAGED_CONTRIBUTION_VERIFICATIONS,
    props<{ filter: string, page: number }>());

export const findPagedContributionVerificationsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_VERIFICATIONS_SUCCESS,
    props<ContributionVerificationResult>());

export const findPagedContributionVerificationsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_VERIFICATIONS_ERROR,
    props<ApplicationError>());

export const findContributionVerificationTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributionVerificationTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_TASK_BY_TASK_ID_SUCCESS,
    props<ContributionVerificationTaskSummary>());

export const findContributionVerificationTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributionVerificationRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributionVerificationRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributionVerificationRecordSummary>());

export const findContributionVerificationRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributionVerificationTaskAction = createAction(
    CLAIM_CONTRIBUTION_VERIFICATION_TASK,
    props<{ taskIds: string[] }>());

export const claimContributionVerificationTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseContributionVerificationTaskAction = createAction(
    RELEASE_CONTRIBUTION_VERIFICATION_TASK,
    props<{ taskId: string }>());

export const releaseContributionVerificationTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributionVerificationTaskAction = createAction(
    COMPLETE_CONTRIBUTION_VERIFICATION_TASK,
    props<{ taskId: string }>());

export const completeContributionVerificationTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionVerificationTaskAction = createAction(
    CANCEL_CONTRIBUTION_VERIFICATION_TASK,
    props<ContributionVerificationTaskSummary>());

export const cancelContributionVerificationTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionVerificationTaskErrorAction = createAction(
    CANCEL_CONTRIBUTION_VERIFICATION_TASK_ERROR,
    props<ApplicationError>());

export const startContributionVerificationTaskAction = createAction(
    START_CONTRIBUTION_VERIFICATION_TASK,
    props<ContributionVerificationTaskStarter>());

export const startContributionVerificationTaskSuccessAction = createAction(
    START_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributionVerificationTaskErrorAction = createAction(
    START_CONTRIBUTION_VERIFICATION_TASK_ERROR,
    props<ApplicationError>());

export const updateContributionVerificationAction = createAction(
    UPDATE_CONTRIBUTION_VERIFICATION,
    props<ContributionVerification>());

export const updateContributionVerificationSuccessAction = createAction(
    UPDATE_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<ContributionVerification>());

export const updateContributionVerificationErrorAction = createAction(
    UPDATE_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());

export const removeContributionVerificationTaskAction = createAction(
    REMOVE_CONTRIBUTION_VERIFICATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributionVerificationTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributionVerificationTaskErrorAction = createAction(
    REMOVE_CONTRIBUTION_VERIFICATION_TASK_ERROR,
    props<ApplicationError>());

export const queryContributionVerificationTaskAction = createAction(
    QUERY_CONTRIBUTION_VERIFICATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributionVerificationTaskSuccessAction = createAction(
    QUERY_CONTRIBUTION_VERIFICATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributionVerificationTaskErrorAction = createAction(
    QUERY_CONTRIBUTION_VERIFICATION_TASK_ERROR,
    props<ApplicationError>());

export const newContributionVerificationTaskAction = createAction(
    NEW_CONTRIBUTION_VERIFICATION_TASK);

export const reloadContributionVerificationPageAction = createAction(
    RELOAD_CONTRIBUTION_VERIFICATION_PAGE);

export const loadContributionVerificationAction = createAction(
    LOAD_CONTRIBUTION_VERIFICATION,
    props<ContributionVerification>());

export const resetContributionVerificationAction = createAction(
    RESET_CONTRIBUTION_VERIFICATION);

//  related

// transaction
export const findContributionVerificationTransactionsAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_TRANSACTIONS,
    props<ContributionVerification>());

export const findContributionVerificationTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributionVerificationTransaction[] }>());

export const findContributionVerificationTransactionsErrorAction = createAction(
    FIND_CONTRIBUTION_VERIFICATION_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addContributionVerificationTransactionAction = createAction(
    ADD_CONTRIBUTION_VERIFICATION_TRANSACTION,
    props<{ verification: ContributionVerification, transaction: ContributionVerificationTransaction }>());

export const addContributionVerificationTransactionSuccessAction = createAction(
    ADD_CONTRIBUTION_VERIFICATION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addContributionVerificationTransactionErrorAction = createAction(
    ADD_CONTRIBUTION_VERIFICATION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateContributionVerificationTransactionAction = createAction(
    UPDATE_CONTRIBUTION_VERIFICATION_TRANSACTION,
    props<{ verification: ContributionVerification, transaction: ContributionVerificationTransaction }>());

export const updateContributionVerificationTransactionSuccessAction = createAction(
    UPDATE_CONTRIBUTION_VERIFICATION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributionVerificationTransactionErrorAction = createAction(
    UPDATE_CONTRIBUTION_VERIFICATION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteContributionVerificationTransactionAction = createAction(
    DELETE_CONTRIBUTION_VERIFICATION_TRANSACTION,
    props<{ verification: ContributionVerification, transaction: ContributionVerificationTransaction }>());

export const deleteContributionVerificationTransactionSuccessAction = createAction(
    DELETE_CONTRIBUTION_VERIFICATION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributionVerificationTransactionErrorAction = createAction(
    DELETE_CONTRIBUTION_VERIFICATION_TRANSACTION_ERROR,
    props<ApplicationError>());


// testing
export const linkContributionVerificationAction = createAction(
    LINK_CONTRIBUTION_VERIFICATION,
    props<ContributionVerification>());

export const linkContributionVerificationSuccessAction = createAction(
    LINK_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<ApplicationSuccess>());

export const linkContributionVerificationErrorAction = createAction(
    LINK_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());
export const unlinkContributionVerificationAction = createAction(
    UNLINK_CONTRIBUTION_VERIFICATION,
    props<ContributionVerification>());

export const unlinkContributionVerificationSuccessAction = createAction(
    UNLINK_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<ApplicationSuccess>());

export const unlinkContributionVerificationErrorAction = createAction(
    UNLINK_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());
export const recalculateContributionVerificationAction = createAction(
    RECALCULATE_CONTRIBUTION_VERIFICATION,
    props<ContributionVerification>());

export const recalculateContributionVerificationSuccessAction = createAction(
    RECALCULATE_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<ApplicationSuccess>());

export const recalculateContributionVerificationErrorAction = createAction(
    RECALCULATE_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());
export const postContributionVerificationAction = createAction(
    POST_CONTRIBUTION_VERIFICATION,
    props<ContributionVerification>());

export const postContributionVerificationSuccessAction = createAction(
    POST_CONTRIBUTION_VERIFICATION_SUCCESS,
    props<ApplicationSuccess>());

export const postContributionVerificationErrorAction = createAction(
    POST_CONTRIBUTION_VERIFICATION_ERROR,
    props<ApplicationError>());
