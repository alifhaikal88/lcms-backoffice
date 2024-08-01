import {createAction, props} from '@ngrx/store';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {TaskCount} from "@app/shared/models/task-count.model";
import {
    ContributorAccountRollover,
    ContributorAccountRolloverRecordSummary,
    ContributorAccountRolloverRecordSummaryResult,
    ContributorAccountRolloverResult,
    ContributorAccountRolloverTaskSummary,
    ContributorAccountRolloverTaskSummaryResult
} from "@app/shared/models/contributor-account-rollover.model";
import {
    ContributorAccountRolloverTaskStarter
} from "@app/shared/models/contributor-account-rollover-task-starter.model";
import {ContributorAccountRolloverTransaction} from "@app/shared/models/contributor-account-rollover-transaction.model";
import {ContributorAccountRolloverDocument} from "@app/shared/models/contributor-account-rollover-document.model";

export const FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_ROLLOVERS = '[ContributorAccountRollover] Find Assigned ContributorAccountRollovers';
export const FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS = '[ContributorAccountRollover] Find Assigned ContributorAccountRollovers Success';
export const FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR = '[ContributorAccountRollover] Find Assigned ContributorAccountRollovers Error';
export const FIND_POOLED_CONTRIBUTOR_ACCOUNT_ROLLOVERS = '[ContributorAccountRollover] Find Pooled ContributorAccountRollovers';
export const FIND_POOLED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS = '[ContributorAccountRollover] Find Pooled ContributorAccountRollovers Success';
export const FIND_POOLED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR = '[ContributorAccountRollover] Find Pooled ContributorAccountRollovers Error';
export const FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_ROLLOVERS = '[ContributorAccountRollover] Find Archived ContributorAccountRollovers';
export const FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS = '[ContributorAccountRollover] Find Archived ContributorAccountRollovers Success';
export const FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR = '[ContributorAccountRollover] Find Archived ContributorAccountRollovers Error';

export const COUNT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Count ContributorAccountRollovers task';
export const COUNT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Count  ContributorAccountRollovers task Success';
export const COUNT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Count  ContributorAccountRollovers task Error';

export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_BY_TASK_ID = '[ContributorAccountRollover] Find ContributorAccountRollover Task By Task Id';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_BY_TASK_ID_SUCCESS = '[ContributorAccountRollover] Find ContributorAccountRollover Task By Task Id Success';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_BY_TASK_ID_ERROR = '[ContributorAccountRollover] Find ContributorAccountRollover Task By Task Id Error';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_RECORD_BY_RECORD_ID = '[ContributorAccountRollover] Find ContributorAccountRollover Record By Record Id';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_RECORD_BY_RECORD_ID_SUCCESS = '[ContributorAccountRollover] Find ContributorAccountRollover Record By Record Id Success';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_RECORD_BY_RECORD_ID_ERROR = '[ContributorAccountRollover] Find ContributorAccountRollover Record By Record Id Error';
export const START_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Start ContributorAccountRollover Task';
export const START_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Start ContributorAccountRollover Task Success';
export const START_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Start ContributorAccountRollover Task Error';
export const CLAIM_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Claim ContributorAccountRollover Task';
export const CLAIM_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Claim ContributorAccountRollover Task Success';
export const CLAIM_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Claim ContributorAccountRollover Task Error';
export const RELEASE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Release ContributorAccountRollover Task';
export const RELEASE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Release ContributorAccountRollover Task Success';
export const RELEASE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Release ContributorAccountRollover Task Error';
export const COMPLETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Complete ContributorAccountRollover Task';
export const COMPLETE_AND_PRINT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Complete And Print ContributorAccountRollover Task';
export const COMPLETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Complete ContributorAccountRollover Task Success';
export const COMPLETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Complete ContributorAccountRollover Task Error';
export const CANCEL_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Cancel ContributorAccountRollover Task';
export const CANCEL_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Cancel ContributorAccountRollover Task Success';
export const CANCEL_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Cancel ContributorAccountRollover Task Error';
export const REMOVE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Remove ContributorAccountRollover Task';
export const REMOVE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Remove ContributorAccountRollover Task Success';
export const REMOVE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Remove ContributorAccountRollover Task Error';

export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_ROLLOVERS = '[ContributorAccountRollover] Find Paged ContributorAccountRollovers';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS = '[ContributorAccountRollover] Find Paged ContributorAccountRollovers Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR = '[ContributorAccountRollover] Find Paged ContributorAccountRollovers Error';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_BY_REFERENCE_NO = '[ContributorAccountRollover] Find Assigned ContributorAccountRollover By Reference No';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_BY_REFERENCE_NO_SUCCESS = '[ContributorAccountRollover] Find Assigned ContributorAccountRollover By Reference No Success';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_BY_REFERENCE_NO_ERROR = '[ContributorAccountRollover] Find Assigned ContributorAccountRollover By Reference No Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER = '[ContributorAccountRollover] Update ContributorAccountRollover';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_SUCCESS = '[ContributorAccountRollover] Update ContributorAccountRollover Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_ERROR = '[ContributorAccountRollover] Update ContributorAccountRollover Error';

export const QUERY_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK = '[ContributorAccountRollover] Query ContributorAccountRollover task';
export const QUERY_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS = '[ContributorAccountRollover] Query ContributorAccountRollover task success';
export const QUERY_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR = '[ContributorAccountRollover] Query ContributorAccountRollover task error';
export const RELOAD_CONTRIBUTOR_ACCOUNT_ROLLOVER_PAGE = '[ContributorAccountRollover] Reload ContributorAccountRollover page';
export const LOAD_CONTRIBUTOR_ACCOUNT_ROLLOVER = '[ContributorAccountRollover] Load ContributorAccountRollover';
export const RESET_CONTRIBUTOR_ACCOUNT_ROLLOVER = '[ContributorAccountRollover] Reset ContributorAccountRollover';

// transaction
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTIONS = '[ContributorAccountRollover] Find ContributorAccountRollover Transaction';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTIONS_SUCCESS = '[ContributorAccountRollover] Find ContributorAccountRollover Transaction  Success';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTIONS_ERROR = '[ContributorAccountRollover] Find ContributorAccountRollover Transaction  Error';
export const ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION = '[ContributorAccountRollover] Add ContributorAccountRollover Transaction';
export const ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_SUCCESS = '[ContributorAccountRollover] Add ContributorAccountRollover Transaction  Success';
export const ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_ERROR = '[ContributorAccountRollover] Add ContributorAccountRollover Transaction  Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION = '[ContributorAccountRollover] Update ContributorAccountRollover Transaction';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_SUCCESS = '[ContributorAccountRollover] Update ContributorAccountRollover Transaction  Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_ERROR = '[ContributorAccountRollover] Update ContributorAccountRollover Transaction  Error';
export const DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION = '[ContributorAccountRollover] Delete ContributorAccountRollover Transaction';
export const DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_SUCCESS = '[ContributorAccountRollover] Delete ContributorAccountRollover Transaction  Success';
export const DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_ERROR = '[ContributorAccountRollover] Delete ContributorAccountRollover Transaction  Error';
// document
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENTS = '[ContributorAccountRollover] Find ContributorAccountRollover Document';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENTS_SUCCESS = '[ContributorAccountRollover] Find ContributorAccountRollover Document  Success';
export const FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENTS_ERROR = '[ContributorAccountRollover] Find ContributorAccountRollover Document  Error';
export const ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT = '[ContributorAccountRollover] Add ContributorAccountRollover Document';
export const ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_SUCCESS = '[ContributorAccountRollover] Add ContributorAccountRollover Document  Success';
export const ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_ERROR = '[ContributorAccountRollover] Add ContributorAccountRollover Document  Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT = '[ContributorAccountRollover] Update ContributorAccountRollover Document';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_SUCCESS = '[ContributorAccountRollover] Update ContributorAccountRollover Document  Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_ERROR = '[ContributorAccountRollover] Update ContributorAccountRollover Document  Error';
export const DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT = '[ContributorAccountRollover] Delete ContributorAccountRollover Document';
export const DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_SUCCESS = '[ContributorAccountRollover] Delete ContributorAccountRollover Document  Success';
export const DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_ERROR = '[ContributorAccountRollover] Delete ContributorAccountRollover Document  Error';

// navigation
export const NAVIGATE_TO_ASSIGNED_INBOX = '[ContributorAccountRollover] Navigate to Assigned Inbox';
export const NAVIGATE_TO_POOLED_INBOX = '[ContributorAccountRollover] Navigate to Pooled Inbox';


export const findContributorAccountRolloverByReferenceNoAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributorAccountRolloverByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_BY_REFERENCE_NO_SUCCESS,
    props<ContributorAccountRollover>());

export const findContributorAccountRolloverByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedContributorAccountRolloversAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_ROLLOVERS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedContributorAccountRolloversSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS,
    props<ContributorAccountRolloverTaskSummaryResult>());

export const findAssignedContributorAccountRolloversErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR,
    props<ApplicationError>());

export const findPooledContributorAccountRolloversAction = createAction(
    FIND_POOLED_CONTRIBUTOR_ACCOUNT_ROLLOVERS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledContributorAccountRolloversSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS,
    props<ContributorAccountRolloverTaskSummaryResult>());

export const findPooledContributorAccountRolloversErrorAction = createAction(
    FIND_POOLED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR,
    props<ApplicationError>());

export const findArchivedContributorAccountRolloversAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_ROLLOVERS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number, }>());

export const findArchivedContributorAccountRolloversSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS,
    props<ContributorAccountRolloverRecordSummaryResult>());

export const findArchivedContributorAccountRolloversErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR,
    props<ApplicationError>());

export const countContributorAccountRolloverTaskAction = createAction(
    COUNT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK);

export const countContributorAccountRolloverTaskSuccessAction = createAction(
    COUNT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<TaskCount>());

export const countContributorAccountRolloverTaskErrorAction = createAction(
    COUNT_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const findPagedContributorAccountRolloversAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_ROLLOVERS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributorAccountRolloversSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_SUCCESS,
    props<ContributorAccountRolloverResult>());

export const findPagedContributorAccountRolloversErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_ROLLOVERS_ERROR,
    props<ApplicationError>());

export const findContributorAccountRolloverTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributorAccountRolloverTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_BY_TASK_ID_SUCCESS,
    props<ContributorAccountRolloverTaskSummary>());

export const findContributorAccountRolloverTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributorAccountRolloverRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributorAccountRolloverRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributorAccountRolloverRecordSummary>());

export const findContributorAccountRolloverRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributorAccountRolloverTaskAction = createAction(
    CLAIM_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<{ taskId: string }>());

export const claimContributorAccountRolloverTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const claimContributorAccountRolloverTaskErrorAction = createAction(
    CLAIM_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const releaseContributorAccountRolloverTaskAction = createAction(
    RELEASE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<{ taskId: string }>());

export const releaseContributorAccountRolloverTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorAccountRolloverTaskAction = createAction(
    COMPLETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<{ taskId: string }>());

export const completeContributorAccountRolloverTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorAccountRolloverTaskErrorAction = createAction(
    COMPLETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const cancelContributorAccountRolloverTaskAction = createAction(
    CANCEL_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<ContributorAccountRolloverTaskSummary>());

export const cancelContributorAccountRolloverTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorAccountRolloverTaskErrorAction = createAction(
    CANCEL_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const startContributorAccountRolloverTaskAction = createAction(
    START_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<ContributorAccountRolloverTaskStarter>());

export const startContributorAccountRolloverTaskSuccessAction = createAction(
    START_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributorAccountRolloverTaskErrorAction = createAction(
    START_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const updateContributorAccountRolloverAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER,
    props<ContributorAccountRollover>());

export const updateContributorAccountRolloverSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_SUCCESS,
    props<ContributorAccountRollover>());

export const updateContributorAccountRolloverErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_ERROR,
    props<ApplicationError>());

export const removeContributorAccountRolloverTaskAction = createAction(
    REMOVE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributorAccountRolloverTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributorAccountRolloverTaskErrorAction = createAction(
    REMOVE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const queryContributorAccountRolloverTaskAction = createAction(
    QUERY_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributorAccountRolloverTaskSuccessAction = createAction(
    QUERY_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributorAccountRolloverTaskErrorAction = createAction(
    QUERY_CONTRIBUTOR_ACCOUNT_ROLLOVER_TASK_ERROR,
    props<ApplicationError>());

export const reloadContributorAccountRolloverPageAction = createAction(
    RELOAD_CONTRIBUTOR_ACCOUNT_ROLLOVER_PAGE);

export const loadContributorAccountRolloverAction = createAction(
    LOAD_CONTRIBUTOR_ACCOUNT_ROLLOVER,
    props<ContributorAccountRollover>());

export const resetContributorAccountRolloverAction = createAction(
    RESET_CONTRIBUTOR_ACCOUNT_ROLLOVER);

//  transaction

export const findContributorAccountRolloverTransactionsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTIONS,
    props<ContributorAccountRollover>());

export const findContributorAccountRolloverTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributorAccountRolloverTransaction[] }>());

export const findContributorAccountRolloverTransactionsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addContributorAccountRolloverTransactionAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION,
    props<{ rollover: ContributorAccountRollover, transaction: ContributorAccountRolloverTransaction }>());

export const addContributorAccountRolloverTransactionSuccessAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorAccountRolloverTransactionErrorAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateContributorAccountRolloverTransactionAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION,
    props<{ rollover: ContributorAccountRollover, transaction: ContributorAccountRolloverTransaction }>());

export const updateContributorAccountRolloverTransactionSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorAccountRolloverTransactionErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteContributorAccountRolloverTransactionAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION,
    props<{ rollover: ContributorAccountRollover, transaction: ContributorAccountRolloverTransaction }>());

export const deleteContributorAccountRolloverTransactionSuccessAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorAccountRolloverTransactionErrorAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_TRANSACTION_ERROR,
    props<ApplicationError>());

//  document

export const findContributorAccountRolloverDocumentsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENTS,
    props<ContributorAccountRollover>());

export const findContributorAccountRolloverDocumentsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENTS_SUCCESS,
    props<{ documents: ContributorAccountRolloverDocument[] }>());

export const findContributorAccountRolloverDocumentsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const addContributorAccountRolloverDocumentAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT,
    props<{ rollover: ContributorAccountRollover, document: ContributorAccountRolloverDocument }>());

export const addContributorAccountRolloverDocumentSuccessAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorAccountRolloverDocumentErrorAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_ERROR,
    props<ApplicationError>());

export const updateContributorAccountRolloverDocumentAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT,
    props<{ rollover: ContributorAccountRollover, document: ContributorAccountRolloverDocument }>());

export const updateContributorAccountRolloverDocumentSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorAccountRolloverDocumentErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_ERROR,
    props<ApplicationError>());

export const deleteContributorAccountRolloverDocumentAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT,
    props<{ rollover: ContributorAccountRollover, document: ContributorAccountRolloverDocument }>());

export const deleteContributorAccountRolloverDocumentSuccessAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorAccountRolloverDocumentErrorAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_ROLLOVER_DOCUMENT_ERROR,
    props<ApplicationError>());


// navigation
export const navigateToAssignedInboxAction = createAction(
    NAVIGATE_TO_ASSIGNED_INBOX);
export const navigateToPooledInboxAction = createAction(
    NAVIGATE_TO_POOLED_INBOX);
