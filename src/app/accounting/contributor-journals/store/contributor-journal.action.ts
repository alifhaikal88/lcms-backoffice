import {createAction, props} from '@ngrx/store';
import {
    ContributorJournal,
    ContributorJournalRecordSummary,
    ContributorJournalRecordSummaryResult,
    ContributorJournalResult,
    ContributorJournalTaskSummary,
    ContributorJournalTaskSummaryResult
} from '@app/shared/models/contributor-journal.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributorJournalEntry} from '@app/shared/models/contributor-journal-entry.model';
import {ContributorJournalTaskStarter} from "@app/shared/models/contributor-journal-task-starter.model";
import {ContributorJournalTransaction} from "@app/shared/models/contributor-journal-transaction.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {ContributorJournalDocument} from "@app/shared/models/contributor-journal-document.model";

export const FIND_ASSIGNED_CONTRIBUTOR_JOURNALS = '[ContributorJournal] Find Assigned ContributorJournals';
export const FIND_ASSIGNED_CONTRIBUTOR_JOURNALS_SUCCESS = '[ContributorJournal] Find Assigned ContributorJournals Success';
export const FIND_ASSIGNED_CONTRIBUTOR_JOURNALS_ERROR = '[ContributorJournal] Find Assigned ContributorJournals Error';
export const FIND_POOLED_CONTRIBUTOR_JOURNALS = '[ContributorJournal] Find Pooled ContributorJournals';
export const FIND_POOLED_CONTRIBUTOR_JOURNALS_SUCCESS = '[ContributorJournal] Find Pooled ContributorJournals Success';
export const FIND_POOLED_CONTRIBUTOR_JOURNALS_ERROR = '[ContributorJournal] Find Pooled ContributorJournals Error';
export const FIND_ARCHIVED_CONTRIBUTOR_JOURNALS = '[ContributorJournal] Find Archived ContributorJournals';
export const FIND_ARCHIVED_CONTRIBUTOR_JOURNALS_SUCCESS = '[ContributorJournal] Find Archived ContributorJournals Success';
export const FIND_ARCHIVED_CONTRIBUTOR_JOURNALS_ERROR = '[ContributorJournal] Find Archived ContributorJournals Error';

export const COUNT_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Count ContributorJournals task';
export const COUNT_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Count  ContributorJournals task Success';
export const COUNT_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Count  ContributorJournals task Error';

export const FIND_CONTRIBUTOR_JOURNAL_TASK_BY_TASK_ID = '[ContributorJournal] Find ContributorJournal Task By Task Id';
export const FIND_CONTRIBUTOR_JOURNAL_TASK_BY_TASK_ID_SUCCESS = '[ContributorJournal] Find ContributorJournal Task By Task Id Success';
export const FIND_CONTRIBUTOR_JOURNAL_TASK_BY_TASK_ID_ERROR = '[ContributorJournal] Find ContributorJournal Task By Task Id Error';
export const FIND_CONTRIBUTOR_JOURNAL_RECORD_BY_RECORD_ID = '[ContributorJournal] Find ContributorJournal Record By Record Id';
export const FIND_CONTRIBUTOR_JOURNAL_RECORD_BY_RECORD_ID_SUCCESS = '[ContributorJournal] Find ContributorJournal Record By Record Id Success';
export const FIND_CONTRIBUTOR_JOURNAL_RECORD_BY_RECORD_ID_ERROR = '[ContributorJournal] Find ContributorJournal Record By Record Id Error';
export const START_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Start ContributorJournal Task';
export const START_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Start ContributorJournal Task Success';
export const START_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Start ContributorJournal Task Error';
export const CLAIM_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Claim ContributorJournal Task';
export const CLAIM_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Claim ContributorJournal Task Success';
export const CLAIM_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Claim ContributorJournal Task Error';
export const RELEASE_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Release ContributorJournal Task';
export const RELEASE_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Release ContributorJournal Task Success';
export const RELEASE_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Release ContributorJournal Task Error';
export const COMPLETE_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Complete ContributorJournal Task';
export const COMPLETE_AND_PRINT_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Complete And Print ContributorJournal Task';
export const COMPLETE_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Complete ContributorJournal Task Success';
export const COMPLETE_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Complete ContributorJournal Task Error';
export const CANCEL_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Cancel ContributorJournal Task';
export const CANCEL_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Cancel ContributorJournal Task Success';
export const CANCEL_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Cancel ContributorJournal Task Error';
export const REMOVE_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Remove ContributorJournal Task';
export const REMOVE_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Remove ContributorJournal Task Success';
export const REMOVE_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Remove ContributorJournal Task Error';

export const FIND_PAGED_CONTRIBUTOR_JOURNALS = '[ContributorJournal] Find Paged ContributorJournals';
export const FIND_PAGED_CONTRIBUTOR_JOURNALS_SUCCESS = '[ContributorJournal] Find Paged ContributorJournals Success';
export const FIND_PAGED_CONTRIBUTOR_JOURNALS_ERROR = '[ContributorJournal] Find Paged ContributorJournals Error';
export const FIND_CONTRIBUTOR_JOURNAL_BY_REFERENCE_NO = '[ContributorJournal] Find Assigned ContributorJournal By Reference No';
export const FIND_CONTRIBUTOR_JOURNAL_BY_REFERENCE_NO_SUCCESS = '[ContributorJournal] Find Assigned ContributorJournal By Reference No Success';
export const FIND_CONTRIBUTOR_JOURNAL_BY_REFERENCE_NO_ERROR = '[ContributorJournal] Find Assigned ContributorJournal By Reference No Error';
export const UPDATE_CONTRIBUTOR_JOURNAL = '[ContributorJournal] Update ContributorJournal';
export const UPDATE_CONTRIBUTOR_JOURNAL_SUCCESS = '[ContributorJournal] Update ContributorJournal Success';
export const UPDATE_CONTRIBUTOR_JOURNAL_ERROR = '[ContributorJournal] Update ContributorJournal Error';

export const QUERY_CONTRIBUTOR_JOURNAL_TASK = '[ContributorJournal] Query ContributorJournal task';
export const QUERY_CONTRIBUTOR_JOURNAL_TASK_SUCCESS = '[ContributorJournal] Query ContributorJournal task success';
export const QUERY_CONTRIBUTOR_JOURNAL_TASK_ERROR = '[ContributorJournal] Query ContributorJournal task error';
export const RELOAD_CONTRIBUTOR_JOURNAL_PAGE = '[ContributorJournal] Reload ContributorJournal page';
export const LOAD_CONTRIBUTOR_JOURNAL = '[ContributorJournal] Load ContributorJournal';
export const RESET_CONTRIBUTOR_JOURNAL = '[ContributorJournal] Reset ContributorJournal';

// entry
export const FIND_CONTRIBUTOR_JOURNAL_ENTRIES = '[ContributorJournal] Find ContributorJournal Entry';
export const FIND_CONTRIBUTOR_JOURNAL_ENTRIES_SUCCESS = '[ContributorJournal] Find ContributorJournal Entry  Success';
export const FIND_CONTRIBUTOR_JOURNAL_ENTRIES_ERROR = '[ContributorJournal] Find ContributorJournal Entry  Error';
export const ADD_CONTRIBUTOR_JOURNAL_ENTRY = '[ContributorJournal] Add ContributorJournal Entry';
export const ADD_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS = '[ContributorJournal] Add ContributorJournal Entry  Success';
export const ADD_CONTRIBUTOR_JOURNAL_ENTRY_ERROR = '[ContributorJournal] Add ContributorJournal Entry  Error';
export const UPDATE_CONTRIBUTOR_JOURNAL_ENTRY = '[ContributorJournal] Update ContributorJournal Entry';
export const UPDATE_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS = '[ContributorJournal] Update ContributorJournal Entry  Success';
export const UPDATE_CONTRIBUTOR_JOURNAL_ENTRY_ERROR = '[ContributorJournal] Update ContributorJournal Entry  Error';
export const DELETE_CONTRIBUTOR_JOURNAL_ENTRY = '[ContributorJournal] Delete ContributorJournal Entry';
export const DELETE_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS = '[ContributorJournal] Delete ContributorJournal Entry  Success';
export const DELETE_CONTRIBUTOR_JOURNAL_ENTRY_ERROR = '[ContributorJournal] Delete ContributorJournal Entry  Error';
// transaction
export const FIND_CONTRIBUTOR_JOURNAL_TRANSACTIONS = '[ContributorJournal] Find ContributorJournal Transaction';
export const FIND_CONTRIBUTOR_JOURNAL_TRANSACTIONS_SUCCESS = '[ContributorJournal] Find ContributorJournal Transaction  Success';
export const FIND_CONTRIBUTOR_JOURNAL_TRANSACTIONS_ERROR = '[ContributorJournal] Find ContributorJournal Transaction  Error';
export const ADD_CONTRIBUTOR_JOURNAL_TRANSACTION = '[ContributorJournal] Add ContributorJournal Transaction';
export const ADD_CONTRIBUTOR_JOURNAL_TRANSACTION_SUCCESS = '[ContributorJournal] Add ContributorJournal Transaction  Success';
export const ADD_CONTRIBUTOR_JOURNAL_TRANSACTION_ERROR = '[ContributorJournal] Add ContributorJournal Transaction  Error';
export const UPDATE_CONTRIBUTOR_JOURNAL_TRANSACTION = '[ContributorJournal] Update ContributorJournal Transaction';
export const UPDATE_CONTRIBUTOR_JOURNAL_TRANSACTION_SUCCESS = '[ContributorJournal] Update ContributorJournal Transaction  Success';
export const UPDATE_CONTRIBUTOR_JOURNAL_TRANSACTION_ERROR = '[ContributorJournal] Update ContributorJournal Transaction  Error';
export const DELETE_CONTRIBUTOR_JOURNAL_TRANSACTION = '[ContributorJournal] Delete ContributorJournal Transaction';
export const DELETE_CONTRIBUTOR_JOURNAL_TRANSACTION_SUCCESS = '[ContributorJournal] Delete ContributorJournal Transaction  Success';
export const DELETE_CONTRIBUTOR_JOURNAL_TRANSACTION_ERROR = '[ContributorJournal] Delete ContributorJournal Transaction  Error';
// document
export const FIND_CONTRIBUTOR_JOURNAL_DOCUMENTS = '[ContributorJournal] Find ContributorJournal Document';
export const FIND_CONTRIBUTOR_JOURNAL_DOCUMENTS_SUCCESS = '[ContributorJournal] Find ContributorJournal Document  Success';
export const FIND_CONTRIBUTOR_JOURNAL_DOCUMENTS_ERROR = '[ContributorJournal] Find ContributorJournal Document  Error';
export const ADD_CONTRIBUTOR_JOURNAL_DOCUMENT = '[ContributorJournal] Add ContributorJournal Document';
export const ADD_CONTRIBUTOR_JOURNAL_DOCUMENT_SUCCESS = '[ContributorJournal] Add ContributorJournal Document  Success';
export const ADD_CONTRIBUTOR_JOURNAL_DOCUMENT_ERROR = '[ContributorJournal] Add ContributorJournal Document  Error';
export const UPDATE_CONTRIBUTOR_JOURNAL_DOCUMENT = '[ContributorJournal] Update ContributorJournal Document';
export const UPDATE_CONTRIBUTOR_JOURNAL_DOCUMENT_SUCCESS = '[ContributorJournal] Update ContributorJournal Document  Success';
export const UPDATE_CONTRIBUTOR_JOURNAL_DOCUMENT_ERROR = '[ContributorJournal] Update ContributorJournal Document  Error';
export const DELETE_CONTRIBUTOR_JOURNAL_DOCUMENT = '[ContributorJournal] Delete ContributorJournal Document';
export const DELETE_CONTRIBUTOR_JOURNAL_DOCUMENT_SUCCESS = '[ContributorJournal] Delete ContributorJournal Document  Success';
export const DELETE_CONTRIBUTOR_JOURNAL_DOCUMENT_ERROR = '[ContributorJournal] Delete ContributorJournal Document  Error';

// navigation
export const NAVIGATE_TO_ASSIGNED_INBOX = '[ContributorJournal] Navigate to Assigned Inbox';
export const NAVIGATE_TO_POOLED_INBOX = '[ContributorJournal] Navigate to Pooled Inbox';


export const findContributorJournalByReferenceNoAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findContributorJournalByReferenceNoSuccessAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_BY_REFERENCE_NO_SUCCESS,
    props<ContributorJournal>());

export const findContributorJournalByReferenceNoErrorAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedContributorJournalsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_JOURNALS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributorJournalsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_JOURNALS_SUCCESS,
    props<ContributorJournalTaskSummaryResult>());

export const findAssignedContributorJournalsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTOR_JOURNALS_ERROR,
    props<ApplicationError>());

export const findPooledContributorJournalsAction = createAction(
    FIND_POOLED_CONTRIBUTOR_JOURNALS,
    props<{ filter: string, page: number }>());

export const findPooledContributorJournalsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTOR_JOURNALS_SUCCESS,
    props<ContributorJournalTaskSummaryResult>());

export const findPooledContributorJournalsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTOR_JOURNALS_ERROR,
    props<ApplicationError>());

export const findArchivedContributorJournalsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_JOURNALS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, page: number, }>());

export const findArchivedContributorJournalsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_JOURNALS_SUCCESS,
    props<ContributorJournalRecordSummaryResult>());

export const findArchivedContributorJournalsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTOR_JOURNALS_ERROR,
    props<ApplicationError>());

export const countContributorJournalTaskAction = createAction(
    COUNT_CONTRIBUTOR_JOURNAL_TASK);

export const countContributorJournalTaskSuccessAction = createAction(
    COUNT_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<TaskCount>());

export const countContributorJournalTaskErrorAction = createAction(
    COUNT_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const findPagedContributorJournalsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_JOURNALS,
    props<{ filter: string, page: number }>());

export const findPagedContributorJournalsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_JOURNALS_SUCCESS,
    props<ContributorJournalResult>());

export const findPagedContributorJournalsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_JOURNALS_ERROR,
    props<ApplicationError>());

export const findContributorJournalTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributorJournalTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_TASK_BY_TASK_ID_SUCCESS,
    props<ContributorJournalTaskSummary>());

export const findContributorJournalTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributorJournalRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributorJournalRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributorJournalRecordSummary>());

export const findContributorJournalRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributorJournalTaskAction = createAction(
    CLAIM_CONTRIBUTOR_JOURNAL_TASK,
    props<{ taskId: string }>());

export const claimContributorJournalTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const claimContributorJournalTaskErrorAction = createAction(
    CLAIM_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const releaseContributorJournalTaskAction = createAction(
    RELEASE_CONTRIBUTOR_JOURNAL_TASK,
    props<{ taskId: string }>());

export const releaseContributorJournalTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorJournalTaskAction = createAction(
    COMPLETE_CONTRIBUTOR_JOURNAL_TASK,
    props<{ taskId: string }>());

export const completeContributorJournalTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributorJournalTaskErrorAction = createAction(
    COMPLETE_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const cancelContributorJournalTaskAction = createAction(
    CANCEL_CONTRIBUTOR_JOURNAL_TASK,
    props<ContributorJournalTaskSummary>());

export const cancelContributorJournalTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributorJournalTaskErrorAction = createAction(
    CANCEL_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const startContributorJournalTaskAction = createAction(
    START_CONTRIBUTOR_JOURNAL_TASK,
    props<ContributorJournalTaskStarter>());

export const startContributorJournalTaskSuccessAction = createAction(
    START_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributorJournalTaskErrorAction = createAction(
    START_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const updateContributorJournalAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL,
    props<ContributorJournal>());

export const updateContributorJournalSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_SUCCESS,
    props<ContributorJournal>());

export const updateContributorJournalErrorAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_ERROR,
    props<ApplicationError>());

export const removeContributorJournalTaskAction = createAction(
    REMOVE_CONTRIBUTOR_JOURNAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributorJournalTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributorJournalTaskErrorAction = createAction(
    REMOVE_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const queryContributorJournalTaskAction = createAction(
    QUERY_CONTRIBUTOR_JOURNAL_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributorJournalTaskSuccessAction = createAction(
    QUERY_CONTRIBUTOR_JOURNAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributorJournalTaskErrorAction = createAction(
    QUERY_CONTRIBUTOR_JOURNAL_TASK_ERROR,
    props<ApplicationError>());

export const reloadContributorJournalPageAction = createAction(
    RELOAD_CONTRIBUTOR_JOURNAL_PAGE);

export const loadContributorJournalAction = createAction(
    LOAD_CONTRIBUTOR_JOURNAL,
    props<ContributorJournal>());

export const resetContributorJournalAction = createAction(
    RESET_CONTRIBUTOR_JOURNAL);

//  entry

export const findContributorJournalEntriesAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_ENTRIES,
    props<ContributorJournal>());

export const findContributorJournalEntriesSuccessAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_ENTRIES_SUCCESS,
    props<{ entries: ContributorJournalEntry[] }>());

export const findContributorJournalEntriesErrorAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_ENTRIES_ERROR,
    props<ApplicationError>());

export const addContributorJournalEntryAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_ENTRY,
    props<{ journal: ContributorJournal, entry: ContributorJournalEntry }>());

export const addContributorJournalEntrySuccessAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalEntryErrorAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_ENTRY_ERROR,
    props<ApplicationError>());

export const updateContributorJournalEntryAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_ENTRY,
    props<{ journal: ContributorJournal, entry: ContributorJournalEntry }>());

export const updateContributorJournalEntrySuccessAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalEntryErrorAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_ENTRY_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalEntryAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_ENTRY,
    props<{ journal: ContributorJournal, entry: ContributorJournalEntry }>());

export const deleteContributorJournalEntrySuccessAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_ENTRY_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalEntryErrorAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_ENTRY_ERROR,
    props<ApplicationError>());

//  transaction

export const findContributorJournalTransactionsAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_TRANSACTIONS,
    props<ContributorJournal>());

export const findContributorJournalTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributorJournalTransaction[] }>());

export const findContributorJournalTransactionsErrorAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addContributorJournalTransactionAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_TRANSACTION,
    props<{ journal: ContributorJournal, transaction: ContributorJournalTransaction }>());

export const addContributorJournalTransactionSuccessAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalTransactionErrorAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateContributorJournalTransactionAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_TRANSACTION,
    props<{ journal: ContributorJournal, transaction: ContributorJournalTransaction }>());

export const updateContributorJournalTransactionSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalTransactionErrorAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalTransactionAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_TRANSACTION,
    props<{ journal: ContributorJournal, transaction: ContributorJournalTransaction }>());

export const deleteContributorJournalTransactionSuccessAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalTransactionErrorAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_TRANSACTION_ERROR,
    props<ApplicationError>());

//  document

export const findContributorJournalDocumentsAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_DOCUMENTS,
    props<ContributorJournal>());

export const findContributorJournalDocumentsSuccessAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_DOCUMENTS_SUCCESS,
    props<{ documents: ContributorJournalDocument[] }>());

export const findContributorJournalDocumentsErrorAction = createAction(
    FIND_CONTRIBUTOR_JOURNAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const addContributorJournalDocumentAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_DOCUMENT,
    props<{ journal: ContributorJournal, document: ContributorJournalDocument }>());

export const addContributorJournalDocumentSuccessAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorJournalDocumentErrorAction = createAction(
    ADD_CONTRIBUTOR_JOURNAL_DOCUMENT_ERROR,
    props<ApplicationError>());

export const updateContributorJournalDocumentAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_DOCUMENT,
    props<{ journal: ContributorJournal, document: ContributorJournalDocument }>());

export const updateContributorJournalDocumentSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorJournalDocumentErrorAction = createAction(
    UPDATE_CONTRIBUTOR_JOURNAL_DOCUMENT_ERROR,
    props<ApplicationError>());

export const deleteContributorJournalDocumentAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_DOCUMENT,
    props<{ journal: ContributorJournal, document: ContributorJournalDocument }>());

export const deleteContributorJournalDocumentSuccessAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorJournalDocumentErrorAction = createAction(
    DELETE_CONTRIBUTOR_JOURNAL_DOCUMENT_ERROR,
    props<ApplicationError>());


// navigation
export const navigateToAssignedInboxAction = createAction(
    NAVIGATE_TO_ASSIGNED_INBOX);
export const navigateToPooledInboxAction = createAction(
    NAVIGATE_TO_POOLED_INBOX);
