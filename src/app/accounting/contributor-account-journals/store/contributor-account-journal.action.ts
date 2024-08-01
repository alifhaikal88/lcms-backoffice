import {createAction, props} from '@ngrx/store';
import {
    ContributorAccountJournal,
    ContributorAccountJournalRecordSummary,
    ContributorAccountJournalRecordSummaryResult,
    ContributorAccountJournalResult,
    ContributorAccountJournalTaskSummary,
    ContributorAccountJournalTaskSummaryResult
} from '@app/shared/models/contributor-account-journal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributorAccountJournalEntry} from '@app/shared/models/contributor-account-journal-entry.model';
import {ContributorAccountJournalTaskStarter} from "@app/shared/models/contributor-account-journal-task-starter.model";
import {ContributorAccountJournalTransaction} from "@app/shared/models/contributor-account-journal-transaction.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {ContributorAccountJournalDocument} from "@app/shared/models/contributor-account-journal-document.model";

export const FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_JOURNALS = '[ContributorAccountJournal] Find Assigned ContributorAccountJournals';
export const FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS = '[ContributorAccountJournal] Find Assigned ContributorAccountJournals Success';
export const FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR = '[ContributorAccountJournal] Find Assigned ContributorAccountJournals Error';
export const FIND_POOLED_CONTRIBUTOR_ACCOUNT_JOURNALS = '[ContributorAccountJournal] Find Pooled ContributorAccountJournals';
export const FIND_POOLED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS = '[ContributorAccountJournal] Find Pooled ContributorAccountJournals Success';
export const FIND_POOLED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR = '[ContributorAccountJournal] Find Pooled ContributorAccountJournals Error';
export const FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_JOURNALS = '[ContributorAccountJournal] Find Archived ContributorAccountJournals';
export const FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS = '[ContributorAccountJournal] Find Archived ContributorAccountJournals Success';
export const FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR = '[ContributorAccountJournal] Find Archived ContributorAccountJournals Error';

export const COUNT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Count ContributorAccountJournals task';
export const COUNT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Count  ContributorAccountJournals task Success';
export const COUNT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Count  ContributorAccountJournals task Error';

export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_BY_TASK_ID = '[ContributorAccountJournal] Find ContributorAccountJournal Task By Task Id';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_BY_TASK_ID_SUCCESS = '[ContributorAccountJournal] Find ContributorAccountJournal Task By Task Id Success';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_BY_TASK_ID_ERROR = '[ContributorAccountJournal] Find ContributorAccountJournal Task By Task Id Error';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_RECORD_BY_RECORD_ID = '[ContributorAccountJournal] Find ContributorAccountJournal Record By Record Id';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_RECORD_BY_RECORD_ID_SUCCESS = '[ContributorAccountJournal] Find ContributorAccountJournal Record By Record Id Success';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_RECORD_BY_RECORD_ID_ERROR = '[ContributorAccountJournal] Find ContributorAccountJournal Record By Record Id Error';
export const START_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Start ContributorAccountJournal Task';
export const START_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Start ContributorAccountJournal Task Success';
export const START_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Start ContributorAccountJournal Task Error';
export const CLAIM_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Claim ContributorAccountJournal Task';
export const CLAIM_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Claim ContributorAccountJournal Task Success';
export const CLAIM_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Claim ContributorAccountJournal Task Error';
export const RELEASE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Release ContributorAccountJournal Task';
export const RELEASE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Release ContributorAccountJournal Task Success';
export const RELEASE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Release ContributorAccountJournal Task Error';
export const COMPLETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Complete ContributorAccountJournal Task';
export const COMPLETE_AND_PRINT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Complete And Print ContributorAccountJournal Task';
export const COMPLETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Complete ContributorAccountJournal Task Success';
export const COMPLETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Complete ContributorAccountJournal Task Error';
export const CANCEL_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Cancel ContributorAccountJournal Task';
export const CANCEL_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Cancel ContributorAccountJournal Task Success';
export const CANCEL_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Cancel ContributorAccountJournal Task Error';
export const REMOVE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Remove ContributorAccountJournal Task';
export const REMOVE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Remove ContributorAccountJournal Task Success';
export const REMOVE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Remove ContributorAccountJournal Task Error';

export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_JOURNALS = '[ContributorAccountJournal] Find Paged ContributorAccountJournals';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS = '[ContributorAccountJournal] Find Paged ContributorAccountJournals Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR = '[ContributorAccountJournal] Find Paged ContributorAccountJournals Error';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_BY_REFERENCE_NO = '[ContributorAccountJournal] Find Assigned ContributorAccountJournal By Reference No';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_BY_REFERENCE_NO_SUCCESS = '[ContributorAccountJournal] Find Assigned ContributorAccountJournal By Reference No Success';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_BY_REFERENCE_NO_ERROR = '[ContributorAccountJournal] Find Assigned ContributorAccountJournal By Reference No Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL = '[ContributorAccountJournal] Update ContributorAccountJournal';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_SUCCESS = '[ContributorAccountJournal] Update ContributorAccountJournal Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ERROR = '[ContributorAccountJournal] Update ContributorAccountJournal Error';

export const QUERY_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK = '[ContributorAccountJournal] Query ContributorAccountJournal task';
export const QUERY_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS = '[ContributorAccountJournal] Query ContributorAccountJournal task success';
export const QUERY_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR = '[ContributorAccountJournal] Query ContributorAccountJournal task error';
export const RELOAD_CONTRIBUTOR_ACCOUNT_JOURNAL_PAGE = '[ContributorAccountJournal] Reload ContributorAccountJournal page';
export const LOAD_CONTRIBUTOR_ACCOUNT_JOURNAL = '[ContributorAccountJournal] Load ContributorAccountJournal';
export const RESET_CONTRIBUTOR_ACCOUNT_JOURNAL = '[ContributorAccountJournal] Reset ContributorAccountJournal';

// entry
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRIES = '[ContributorAccountJournal] Find ContributorAccountJournal Entry';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRIES_SUCCESS = '[ContributorAccountJournal] Find ContributorAccountJournal Entry  Success';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRIES_ERROR = '[ContributorAccountJournal] Find ContributorAccountJournal Entry  Error';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY = '[ContributorAccountJournal] Add ContributorAccountJournal Entry';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_SUCCESS = '[ContributorAccountJournal] Add ContributorAccountJournal Entry  Success';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_ERROR = '[ContributorAccountJournal] Add ContributorAccountJournal Entry  Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY = '[ContributorAccountJournal] Update ContributorAccountJournal Entry';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_SUCCESS = '[ContributorAccountJournal] Update ContributorAccountJournal Entry  Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_ERROR = '[ContributorAccountJournal] Update ContributorAccountJournal Entry  Error';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY = '[ContributorAccountJournal] Delete ContributorAccountJournal Entry';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_SUCCESS = '[ContributorAccountJournal] Delete ContributorAccountJournal Entry  Success';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_ERROR = '[ContributorAccountJournal] Delete ContributorAccountJournal Entry  Error';
// transaction
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTIONS = '[ContributorAccountJournal] Find ContributorAccountJournal Transaction';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTIONS_SUCCESS = '[ContributorAccountJournal] Find ContributorAccountJournal Transaction  Success';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTIONS_ERROR = '[ContributorAccountJournal] Find ContributorAccountJournal Transaction  Error';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION = '[ContributorAccountJournal] Add ContributorAccountJournal Transaction';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_SUCCESS = '[ContributorAccountJournal] Add ContributorAccountJournal Transaction  Success';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_ERROR = '[ContributorAccountJournal] Add ContributorAccountJournal Transaction  Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION = '[ContributorAccountJournal] Update ContributorAccountJournal Transaction';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_SUCCESS = '[ContributorAccountJournal] Update ContributorAccountJournal Transaction  Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_ERROR = '[ContributorAccountJournal] Update ContributorAccountJournal Transaction  Error';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION = '[ContributorAccountJournal] Delete ContributorAccountJournal Transaction';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_SUCCESS = '[ContributorAccountJournal] Delete ContributorAccountJournal Transaction  Success';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_ERROR = '[ContributorAccountJournal] Delete ContributorAccountJournal Transaction  Error';
// document
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENTS = '[ContributorAccountJournal] Find ContributorAccountJournal Document';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENTS_SUCCESS = '[ContributorAccountJournal] Find ContributorAccountJournal Document  Success';
export const FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENTS_ERROR = '[ContributorAccountJournal] Find ContributorAccountJournal Document  Error';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT = '[ContributorAccountJournal] Add ContributorAccountJournal Document';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_SUCCESS = '[ContributorAccountJournal] Add ContributorAccountJournal Document  Success';
export const ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_ERROR = '[ContributorAccountJournal] Add ContributorAccountJournal Document  Error';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT = '[ContributorAccountJournal] Update ContributorAccountJournal Document';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_SUCCESS = '[ContributorAccountJournal] Update ContributorAccountJournal Document  Success';
export const UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_ERROR = '[ContributorAccountJournal] Update ContributorAccountJournal Document  Error';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT = '[ContributorAccountJournal] Delete ContributorAccountJournal Document';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_SUCCESS = '[ContributorAccountJournal] Delete ContributorAccountJournal Document  Success';
export const DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_ERROR = '[ContributorAccountJournal] Delete ContributorAccountJournal Document  Error';

// navigation
export const NAVIGATE_TO_ASSIGNED_INBOX = '[ContributorAccountJournal] Navigate to Assigned Inbox';
export const NAVIGATE_TO_POOLED_INBOX = '[ContributorAccountJournal] Navigate to Pooled Inbox';


export const findContributorAccountJournalByReferenceNoAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributorAccountJournalByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_BY_REFERENCE_NO_SUCCESS,
    props<ContributorAccountJournal>());

export const findContributorAccountJournalByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedContributorAccountJournalsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_JOURNALS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedContributorAccountJournalsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS,
    props<ContributorAccountJournalTaskSummaryResult>());

export const findAssignedContributorAccountJournalsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR,
    props<ApplicationError>());

export const findPooledContributorAccountJournalsAction = createAction(
    FIND_POOLED_CONTRIBUTOR_ACCOUNT_JOURNALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledContributorAccountJournalsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS,
    props<ContributorAccountJournalTaskSummaryResult>());

export const findPooledContributorAccountJournalsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR,
    props<ApplicationError>());

export const findArchivedContributorAccountJournalsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_JOURNALS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number, }>());

export const findArchivedContributorAccountJournalsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS,
    props<ContributorAccountJournalRecordSummaryResult>());

export const findArchivedContributorAccountJournalsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR,
    props<ApplicationError>());

export const countContributorAccountJournalTaskAction = createAction(
    COUNT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK);

export const countContributorAccountJournalTaskSuccessAction = createAction(
    COUNT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<TaskCount>());

export const countContributorAccountJournalTaskErrorAction = createAction(
    COUNT_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const findPagedContributorAccountJournalsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_JOURNALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributorAccountJournalsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_JOURNALS_SUCCESS,
    props<ContributorAccountJournalResult>());

export const findPagedContributorAccountJournalsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_JOURNALS_ERROR,
    props<ApplicationError>());

export const findContributorAccountJournalTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributorAccountJournalTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_BY_TASK_ID_SUCCESS,
    props<ContributorAccountJournalTaskSummary>());

export const findContributorAccountJournalTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributorAccountJournalRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributorAccountJournalRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributorAccountJournalRecordSummary>());

export const findContributorAccountJournalRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributorAccountJournalTaskAction = createAction(
    CLAIM_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<{ taskId: string }>());

export const claimContributorAccountJournalTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const claimContributorAccountJournalTaskErrorAction = createAction(
    CLAIM_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const releaseContributorAccountJournalTaskAction = createAction(
    RELEASE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<{ taskId: string }>());

export const releaseContributorAccountJournalTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorAccountJournalTaskAction = createAction(
    COMPLETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<{ taskId: string }>());

export const completeContributorAccountJournalTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorAccountJournalTaskErrorAction = createAction(
    COMPLETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const cancelContributorAccountJournalTaskAction = createAction(
    CANCEL_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<ContributorAccountJournalTaskSummary>());

export const cancelContributorAccountJournalTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorAccountJournalTaskErrorAction = createAction(
    CANCEL_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const startContributorAccountJournalTaskAction = createAction(
    START_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<ContributorAccountJournalTaskStarter>());

export const startContributorAccountJournalTaskSuccessAction = createAction(
    START_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributorAccountJournalTaskErrorAction = createAction(
    START_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const updateContributorAccountJournalAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL,
    props<ContributorAccountJournal>());

export const updateContributorAccountJournalSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_SUCCESS,
    props<ContributorAccountJournal>());

export const updateContributorAccountJournalErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ERROR,
    props<ApplicationError>());

export const removeContributorAccountJournalTaskAction = createAction(
    REMOVE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributorAccountJournalTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributorAccountJournalTaskErrorAction = createAction(
    REMOVE_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const queryContributorAccountJournalTaskAction = createAction(
    QUERY_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributorAccountJournalTaskSuccessAction = createAction(
    QUERY_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributorAccountJournalTaskErrorAction = createAction(
    QUERY_CONTRIBUTOR_ACCOUNT_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const reloadContributorAccountJournalPageAction = createAction(
    RELOAD_CONTRIBUTOR_ACCOUNT_JOURNAL_PAGE);

export const loadContributorAccountJournalAction = createAction(
    LOAD_CONTRIBUTOR_ACCOUNT_JOURNAL,
    props<ContributorAccountJournal>());

export const resetContributorAccountJournalAction = createAction(
    RESET_CONTRIBUTOR_ACCOUNT_JOURNAL);

//  entry

export const findContributorAccountJournalEntriesAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRIES,
    props<ContributorAccountJournal>());

export const findContributorAccountJournalEntriesSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRIES_SUCCESS,
    props<{ entries: ContributorAccountJournalEntry[] }>());

export const findContributorAccountJournalEntriesErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRIES_ERROR,
    props<ApplicationError>());

export const addContributorAccountJournalEntryAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY,
    props<{ journal: ContributorAccountJournal, entry: ContributorAccountJournalEntry }>());

export const addContributorAccountJournalEntrySuccessAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorAccountJournalEntryErrorAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_ERROR,
    props<ApplicationError>());

export const updateContributorAccountJournalEntryAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY,
    props<{ journal: ContributorAccountJournal, entry: ContributorAccountJournalEntry }>());

export const updateContributorAccountJournalEntrySuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorAccountJournalEntryErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_ERROR,
    props<ApplicationError>());

export const deleteContributorAccountJournalEntryAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY,
    props<{ journal: ContributorAccountJournal, entry: ContributorAccountJournalEntry }>());

export const deleteContributorAccountJournalEntrySuccessAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorAccountJournalEntryErrorAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_ENTRY_ERROR,
    props<ApplicationError>());

//  transaction

export const findContributorAccountJournalTransactionsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTIONS,
    props<ContributorAccountJournal>());

export const findContributorAccountJournalTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributorAccountJournalTransaction[] }>());

export const findContributorAccountJournalTransactionsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addContributorAccountJournalTransactionAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION,
    props<{ journal: ContributorAccountJournal, transaction: ContributorAccountJournalTransaction }>());

export const addContributorAccountJournalTransactionSuccessAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorAccountJournalTransactionErrorAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateContributorAccountJournalTransactionAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION,
    props<{ journal: ContributorAccountJournal, transaction: ContributorAccountJournalTransaction }>());

export const updateContributorAccountJournalTransactionSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorAccountJournalTransactionErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteContributorAccountJournalTransactionAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION,
    props<{ journal: ContributorAccountJournal, transaction: ContributorAccountJournalTransaction }>());

export const deleteContributorAccountJournalTransactionSuccessAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorAccountJournalTransactionErrorAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_TRANSACTION_ERROR,
    props<ApplicationError>());

//  document

export const findContributorAccountJournalDocumentsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENTS,
    props<ContributorAccountJournal>());

export const findContributorAccountJournalDocumentsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENTS_SUCCESS,
    props<{ documents: ContributorAccountJournalDocument[] }>());

export const findContributorAccountJournalDocumentsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const addContributorAccountJournalDocumentAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT,
    props<{ journal: ContributorAccountJournal, document: ContributorAccountJournalDocument }>());

export const addContributorAccountJournalDocumentSuccessAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorAccountJournalDocumentErrorAction = createAction(
    ADD_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_ERROR,
    props<ApplicationError>());

export const updateContributorAccountJournalDocumentAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT,
    props<{ journal: ContributorAccountJournal, document: ContributorAccountJournalDocument }>());

export const updateContributorAccountJournalDocumentSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorAccountJournalDocumentErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_ERROR,
    props<ApplicationError>());

export const deleteContributorAccountJournalDocumentAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT,
    props<{ journal: ContributorAccountJournal, document: ContributorAccountJournalDocument }>());

export const deleteContributorAccountJournalDocumentSuccessAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorAccountJournalDocumentErrorAction = createAction(
    DELETE_CONTRIBUTOR_ACCOUNT_JOURNAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// navigation
export const navigateToAssignedInboxAction = createAction(
    NAVIGATE_TO_ASSIGNED_INBOX);
export const navigateToPooledInboxAction = createAction(
    NAVIGATE_TO_POOLED_INBOX);
